document.addEventListener('DOMContentLoaded', () => {
  const projects = window.PROJECTS || [];
  const public_  = projects.filter(p => !p.private);

  // Get ?id= from URL
  const params  = new URLSearchParams(window.location.search);
  const id      = params.get('id');
  const index   = public_.findIndex(p => p.id === id);

  if (index === -1) {
    window.location.href = 'work.html';
    return;
  }

  const p    = public_[index];
  const prev = public_[index - 1] || null;
  const next = public_[index + 1] || null;

  // Page title
  document.title = `${p.title} — ${document.title}`;

  // Cover image
  const coverImg = document.getElementById('project-cover-img');
  if (coverImg && p.cover) {
    coverImg.src = p.cover;
    coverImg.alt = p.title;
  }

  // Info bar
  setText('project-category', p.category);
  setText('project-year', p.year);
  setText('project-title', p.title);
  setText('project-type', p.type);

  // Links
  const linksEl = document.getElementById('project-links');
  if (linksEl) {
    if (p.artstation) {
      linksEl.innerHTML += `<a class="project-info-link" href="${esc(p.artstation)}" target="_blank" rel="noopener">ArtStation ↗</a>`;
    }
    // Gallery link (scroll)
    if (p.gallery && p.gallery.length > 1) {
      const gallLink = document.createElement('a');
      gallLink.className   = 'project-info-link';
      gallLink.href        = '#gallery';
      gallLink.textContent = 'Gallery ↓';
      gallLink.addEventListener('click', e => {
        e.preventDefault();
        document.getElementById('project-gallery')?.scrollIntoView({ behavior: 'smooth' });
      });
      linksEl.appendChild(gallLink);
    }
  }

  // Description
  const descEl = document.getElementById('project-description');
  if (descEl) {
    if (p.description) {
      descEl.textContent = p.description;
    } else {
      descEl.style.display = 'none';
    }
  }

  // Gallery
  const galleryEl = document.getElementById('project-gallery');
  if (galleryEl && p.gallery && p.gallery.length > 1) {
    galleryEl.id = 'gallery';
    p.gallery.forEach((src, i) => {
      const div = document.createElement('div');
      div.className = 'gallery-img' + (i === 0 ? ' wide' : '');
      div.innerHTML = `<img src="${esc(src)}" alt="${esc(p.title)} — image ${i + 1}" loading="lazy">`;
      galleryEl.appendChild(div);
    });
  } else if (galleryEl) {
    galleryEl.style.display = 'none';
  }

  // Counter
  const counterEl = document.getElementById('project-counter');
  if (counterEl) {
    counterEl.textContent = `${index + 1} / ${public_.length}`;
  }

  // Next link
  const nextLink = document.getElementById('next-link');
  if (nextLink) {
    if (next) {
      nextLink.href  = `project.html?id=${encodeURIComponent(next.id)}`;
      nextLink.textContent = 'Next';
      nextLink.style.visibility = 'visible';
    }
  }

  // Prev link (back button shows prev title if available)
  const backLink = document.getElementById('back-link');
  if (backLink && prev) {
    backLink.textContent = '← ' + prev.title;
    backLink.href = `project.html?id=${encodeURIComponent(prev.id)}`;
  }
});

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val ?? '';
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
