document.addEventListener('DOMContentLoaded', () => {
  const projects  = (window.PROJECTS || []).filter(p => !p.private);
  const grid      = document.getElementById('work-grid');
  const filterBar = document.getElementById('filter-bar');
  const countEl   = document.getElementById('work-count');
  if (!grid) return;

  // Build unique sorted tag list
  const tagSet = new Set();
  projects.forEach(p => (p.tags || []).forEach(t => tagSet.add(t)));
  const tags = [...tagSet].sort();

  // Inject filter buttons
  if (filterBar) {
    tags.forEach(tag => {
      const btn = document.createElement('button');
      btn.className    = 'filter-btn';
      btn.dataset.tag  = tag;
      btn.textContent  = tag.replace(/-/g, ' ');
      filterBar.appendChild(btn);
    });
  }

  // Update count
  function updateCount(visible) {
    if (countEl) countEl.textContent = String(visible).padStart(3, '0');
  }

  // Render all grid items
  projects.forEach(p => {
    const item = document.createElement('a');
    item.href      = `project.html?id=${encodeURIComponent(p.id)}`;
    item.className = 'work-item';
    item.role      = 'listitem';
    item.dataset.tags = (p.tags || []).join(' ');

    const imgSrc = p.cover || '';
    item.innerHTML = `
      ${imgSrc
        ? `<img src="${esc(imgSrc)}" alt="${esc(p.title)}" loading="lazy">`
        : `<div style="width:100%;height:100%;background:var(--bg2)"></div>`
      }
      <div class="work-item-overlay">
        <p class="work-item-title">${esc(p.title)}</p>
        <p class="work-item-meta">${esc(p.category)} &nbsp;·&nbsp; ${esc(p.year)}</p>
      </div>
    `;
    grid.appendChild(item);
  });

  updateCount(projects.length);

  // Filter logic
  let activeTag = 'all';

  function applyFilter(tag) {
    activeTag = tag;
    let visible = 0;
    grid.querySelectorAll('.work-item').forEach(item => {
      const show = tag === 'all' || item.dataset.tags.includes(tag);
      item.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    updateCount(visible);
    filterBar?.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tag === tag);
    });
  }

  filterBar?.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (btn) applyFilter(btn.dataset.tag);
  });
});

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
