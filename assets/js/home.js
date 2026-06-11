document.addEventListener('DOMContentLoaded', () => {
  const projects = window.PROJECTS || [];
  const featured = projects.filter(p => p.featured && !p.private);

  const container = document.getElementById('featured-projects');
  const countEl   = document.getElementById('featured-count');
  if (!container) return;

  if (countEl) {
    const n = String(featured.length).padStart(3, '0');
    countEl.textContent = n;
  }

  featured.forEach((p, i) => {
    const card = document.createElement('a');
    card.href      = `project.html?id=${encodeURIComponent(p.id)}`;
    card.className = 'project-card reveal';
    card.style.transitionDelay = `${i * 0.08}s`;

    const imgSrc = p.cover || '';
    const hasCover = Boolean(imgSrc);

    card.innerHTML = `
      <div class="card-image">
        ${hasCover
          ? `<img src="${imgSrc}" alt="${esc(p.title)}" loading="${i === 0 ? 'eager' : 'lazy'}">`
          : `<div style="width:100%;height:100%;background:var(--bg2)"></div>`
        }
      </div>
      <div class="card-info">
        <div class="card-left">
          <div class="card-meta-top">
            <span class="label card-category">${esc(p.category)}</span>
            <span class="label card-year">${esc(p.year)}</span>
          </div>
          <h2 class="card-title">${esc(p.title)}</h2>
        </div>
        <div class="card-right">
          <p class="card-type">${esc(p.type)}</p>
          <div class="card-links">
            <span class="card-link card-link-view">View Project <span class="card-link-arrow">↗</span></span>
            ${p.artstation ? `<a class="card-link" href="${esc(p.artstation)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">ArtStation <span class="card-link-arrow">↗</span></a>` : ''}
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  // Observe the newly created cards - IntersectionObserver fires immediately
  // for elements already in view, and on scroll for the rest.
  const obs = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    }),
    { threshold: 0.08 }
  );
  container.querySelectorAll('.reveal').forEach(el => obs.observe(el));
});

