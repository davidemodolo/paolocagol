#!/usr/bin/env python3
"""
Reads a copy of logs/activity.log (downloaded from the server via FTP/SFTP)
and writes a self-contained HTML report: per-key login activity + expiry
status, and per-image view/download counts. No dependencies beyond Python 3.

Usage:
    python3 tools/analyze-access-log.py path/to/activity.log [-o report.html]
"""

import argparse
import json
import sys
from collections import defaultdict
from datetime import datetime
from html import escape


def load_events(path):
    events = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                events.append(json.loads(line))
            except json.JSONDecodeError:
                print(f"skipping malformed line: {line[:80]!r}", file=sys.stderr)
    return events


def build_key_stats(events):
    stats = defaultdict(lambda: {"success": 0, "fail": 0, "first": None, "last": None, "ips": set()})
    for e in events:
        if e.get("event") not in ("login_success", "login_fail"):
            continue
        key = e.get("key") or "(unknown)"
        s = stats[key]
        s["success" if e["event"] == "login_success" else "fail"] += 1
        ts = e.get("ts", "")
        if ts:
            if s["first"] is None or ts < s["first"]:
                s["first"] = ts
            if s["last"] is None or ts > s["last"]:
                s["last"] = ts
        if e.get("ip"):
            s["ips"].add(e["ip"])
    return stats


def build_image_stats(events):
    stats = defaultdict(lambda: {"views": 0, "downloads": 0, "last": None})
    for e in events:
        image = e.get("image")
        if not image:
            continue
        s = stats[image]
        if e.get("event") == "view":
            s["views"] += 1
        elif e.get("event") == "download":
            s["downloads"] += 1
        ts = e.get("ts", "")
        if ts and (s["last"] is None or ts > s["last"]):
            s["last"] = ts
    return stats


def build_daily_logins(events):
    daily = defaultdict(int)
    for e in events:
        if e.get("event") == "login_success":
            day = str(e.get("ts", ""))[:10]
            if day:
                daily[day] += 1
    return dict(sorted(daily.items()))


def bar_chart(daily):
    if not daily:
        return "<p class='muted'>No successful logins recorded.</p>"
    max_v = max(daily.values()) or 1
    rows = []
    for day, count in daily.items():
        width = round(count / max_v * 100, 1)
        rows.append(
            f"<div class='bar-row'><span class='bar-label'>{escape(day)}</span>"
            f"<span class='bar-track'><span class='bar-fill' style='width:{width}%'></span></span>"
            f"<span class='bar-count'>{count}</span></div>"
        )
    return "<div class='bar-chart'>" + "".join(rows) + "</div>"


def render_html(key_stats, image_stats, daily, generated_at):
    key_rows = ""
    for key, s in sorted(key_stats.items(), key=lambda kv: kv[1]["last"] or "", reverse=True):
        key_rows += (
            f"<tr><td>{escape(key)}</td><td>{s['success']}</td><td>{s['fail']}</td>"
            f"<td>{len(s['ips'])}</td><td>{escape(s['first'] or '')}</td>"
            f"<td>{escape(s['last'] or '')}</td></tr>"
        )

    image_rows = ""
    for image, s in sorted(image_stats.items(), key=lambda kv: (kv[1]["downloads"], kv[1]["views"]), reverse=True):
        image_rows += (
            f"<tr><td>{escape(image)}</td><td>{s['views']}</td>"
            f"<td>{s['downloads']}</td><td>{escape(s['last'] or '')}</td></tr>"
        )

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Private Portfolio - Access Report</title>
<style>
  body {{ font-family: -apple-system, Helvetica, Arial, sans-serif; max-width: 960px; margin: 3rem auto; padding: 0 1.5rem; color: #1a1a1a; }}
  h1 {{ font-size: 1.4rem; }}
  h2 {{ font-size: 1.05rem; margin-top: 2.5rem; border-bottom: 1px solid #ddd; padding-bottom: 0.4rem; }}
  table {{ width: 100%; border-collapse: collapse; font-size: 0.85rem; margin-top: 1rem; }}
  th, td {{ text-align: left; padding: 0.4rem 0.6rem; border-bottom: 1px solid #eee; }}
  th {{ color: #666; font-weight: 600; text-transform: uppercase; font-size: 0.7rem; letter-spacing: 0.05em; }}
  .muted {{ color: #888; font-size: 0.85rem; }}
  .bar-chart {{ margin-top: 1rem; }}
  .bar-row {{ display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.3rem; font-size: 0.78rem; }}
  .bar-label {{ width: 90px; color: #555; font-family: monospace; }}
  .bar-track {{ flex: 1; background: #eee; border-radius: 3px; overflow: hidden; height: 10px; }}
  .bar-fill {{ display: block; height: 100%; background: #c41400; }}
  .bar-count {{ width: 30px; text-align: right; color: #555; }}
  footer {{ margin-top: 3rem; color: #999; font-size: 0.75rem; }}
</style>
</head>
<body>
<h1>Private Portfolio - Access Report</h1>
<p class="muted">Generated {escape(generated_at)} from a downloaded copy of logs/activity.log</p>

<h2>Logins per day</h2>
{bar_chart(daily)}

<h2>Access keys</h2>
<table>
<tr><th>Key</th><th>Successful logins</th><th>Failed attempts</th><th>Distinct IPs</th><th>First seen</th><th>Last seen</th></tr>
{key_rows or '<tr><td colspan="6" class="muted">No login events recorded.</td></tr>'}
</table>

<h2>Images (private portfolio)</h2>
<table>
<tr><th>Image</th><th>Views</th><th>Downloads</th><th>Last seen</th></tr>
{image_rows or '<tr><td colspan="4" class="muted">No image events recorded.</td></tr>'}
</table>

<footer>Generated locally by tools/analyze-access-log.py - this data never leaves your machine.</footer>
</body>
</html>
"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("logfile", help="Path to a local copy of logs/activity.log")
    parser.add_argument("-o", "--output", default="access-report.html", help="Output HTML file (default: access-report.html)")
    args = parser.parse_args()

    events = load_events(args.logfile)
    key_stats = build_key_stats(events)
    image_stats = build_image_stats(events)
    daily = build_daily_logins(events)

    html = render_html(key_stats, image_stats, daily, datetime.now().isoformat(timespec="seconds"))
    with open(args.output, "w", encoding="utf-8") as f:
        f.write(html)

    print(f"Parsed {len(events)} events -> {args.output}")


if __name__ == "__main__":
    main()
