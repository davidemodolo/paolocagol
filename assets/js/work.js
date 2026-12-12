document.addEventListener('DOMContentLoaded', () => {
  const projects  = (window.PROJECTS || []).filter(p => !p.private);
  const grid      = document.getElementById('work-grid');
  const filterBar = document.getElementById('filter-bar');
  const countEl   = document.getElementById('work-count');
  if (!grid) return;

  // Update count
  function updateCount(visible) {
    if (countEl) countEl.textContent = String(visible).padStart(3, '0');
  }

  const WORK_SIZES = '(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 33vw';

  // Render all grid items
  projects.forEach(p => {
    const item = document.createElement('a');
    item.href      = `project?id=${encodeURIComponent(p.id)}`;
    item.className = 'work-item';
    item.role      = 'listitem';
    item.dataset.tags = (p.tags || []).join(' ');

    // Default cover, plus any per-filter covers (see filterCovers in
    // projects.js) - only one is visible at a time, toggled by applyFilter.
    const covers = [['', p.cover], ...Object.entries(p.filterCovers || {})].filter(([, src]) => src);
    item.innerHTML = `
      ${covers.length
        ? covers.map(([tag, src]) => imgTag(src, p.title, {
            sizes: WORK_SIZES,
            className: 'work-cover' + (tag ? ' work-cover-alt' : ''),
          }).replace('<img', `<img data-filter="${esc(tag)}"`)).join('')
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
  grid.querySelectorAll('.work-cover:not(.work-cover-alt)').forEach(img => img.classList.add('is-shown'));

  // Filter logic
  function applyFilter(tag) {
    let visible = 0;
    grid.querySelectorAll('.work-item').forEach(item => {
      const show = tag === 'all' || item.dataset.tags.split(' ').includes(tag);
      item.classList.toggle('hidden', !show);
      if (show) visible++;
      // Show the filter-specific cover if this project has one for `tag`.
      const alt = item.querySelector(`.work-cover-alt[data-filter="${CSS.escape(tag)}"]`);
      item.querySelectorAll('.work-cover').forEach(img => {
        img.classList.toggle('is-shown', alt ? img === alt : !img.dataset.filter);
      });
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

