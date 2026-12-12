document.addEventListener('DOMContentLoaded', () => {
  const projects = window.PROJECTS || [];
  const public_  = projects.filter(p => !p.private);

  // Get ?id= from URL
  const params  = new URLSearchParams(window.location.search);
  const id      = params.get('id');
  const index   = public_.findIndex(p => p.id === id);

  if (index === -1) {
    window.location.href = 'work';
    return;
  }

  const p    = public_[index];
  const prev = public_[index - 1] || null;
  const next = public_[index + 1] || null;

  // Page title
  document.title = `${p.title} - Paolo Cagol`;

  // ── Build image list (cover + gallery) for lightbox ──
  const imageList = [];
  if (p.cover) imageList.push(p.cover);
  if (p.gallery) imageList.push(...p.gallery);

  // ── Cover image ──
  const coverImg = document.getElementById('project-cover-img');
  if (coverImg && p.cover) {
    coverImg.setAttribute('fetchpriority', 'high');
    setResponsiveImg(coverImg, p.cover, '100vw');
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
  const isVideo = src => /\.(mp4|webm|mov)$/i.test(src);

  const galleryEl = document.getElementById('project-gallery');
  if (galleryEl && p.gallery && p.gallery.length > 0) {
    p.gallery.forEach((src, i) => {
      const wide = i === 0;
      const div = document.createElement('div');
      div.className = 'gallery-img' + (wide ? ' wide' : '') + (isVideo(src) ? ' gallery-video' : '');
      div.innerHTML = isVideo(src)
        ? `<video src="${esc(src)}" poster="${esc(videoPoster(src))}" muted playsinline preload="none"></video>
           <span class="gallery-play">▶</span>`
        : imgTag(src, `${p.title} - image ${i + 1}`, { sizes: wide ? '100vw' : '(max-width: 768px) 100vw, 50vw' });
      galleryEl.appendChild(div);
    });
    // Preview videos on hover instead of requiring a click into the lightbox.
    galleryEl.querySelectorAll('.gallery-video').forEach(el => {
      const video = el.querySelector('video');
      if (!video) return;
      el.addEventListener('mouseenter', () => {
        video.currentTime = 0;
        video.play().catch(() => {});
      });
      el.addEventListener('mouseleave', () => {
        video.pause();
      });
    });
  } else if (galleryEl) {
    galleryEl.style.display = 'none';
  }

  // ── Lightbox ──
  const lb       = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lightbox-img');
  const lbVid    = document.getElementById('lightbox-video');
  const lbCount  = document.getElementById('lightbox-counter');
  let lbIndex    = 0;

  function unloadLightboxVideo() {
    lbVid.removeAttribute('src');
    lbVid.load();
  }

  function loadLightboxMedia(idx) {
    const src = imageList[idx];
    if (isVideo(src)) {
      lbImg.style.display = 'none';
      lbVid.style.display = 'block';
      lbVid.src = src;
      lbVid.load();
      lbVid.play().catch(() => {});
    } else {
      lbVid.style.display = 'none';
      unloadLightboxVideo();
      lbImg.style.display = 'block';
      // Serve the 4K (3840px) WebP; fall back to the original on error
      if (isDerivable(src)) {
        lbImg.onerror = () => { lbImg.onerror = null; lbImg.src = src; };
        lbImg.src = derivedPath(src, 3840);
      } else {
        lbImg.onerror = null;
        lbImg.src = src;
      }
      lbImg.alt = `${p.title} - image ${idx + 1}`;
    }
    lbCount.textContent = `${idx + 1} / ${imageList.length}`;
  }

  function openLightbox(idx) {
    if (!lb || !imageList.length) return;
    lbIndex = idx;
    loadLightboxMedia(lbIndex);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    unloadLightboxVideo();
    document.body.style.overflow = '';
  }

  function lbPrev() {
    if (!imageList.length) return;
    lbIndex = (lbIndex - 1 + imageList.length) % imageList.length;
    loadLightboxMedia(lbIndex);
  }

  function lbNext() {
    if (!imageList.length) return;
    lbIndex = (lbIndex + 1) % imageList.length;
    loadLightboxMedia(lbIndex);
  }

  // Click on cover image
  if (coverImg) {
    coverImg.style.cursor = 'pointer';
    coverImg.addEventListener('click', () => openLightbox(0));
  }

  // Click on gallery items (delegate from gallery container)
  if (galleryEl) {
    galleryEl.addEventListener('click', e => {
      const media = e.target.closest('.gallery-img');
      if (!media) return;
      const idx = [...galleryEl.querySelectorAll('.gallery-img')].indexOf(media);
      openLightbox(idx + 1); // +1 because cover is index 0
    });
  }

  // Lightbox controls
  document.getElementById('lightbox')?.addEventListener('click', e => {
    if (e.target === lb) closeLightbox();
  });
  document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  document.querySelector('.lightbox-prev')?.addEventListener('click', e => { e.stopPropagation(); lbPrev(); });
  document.querySelector('.lightbox-next')?.addEventListener('click', e => { e.stopPropagation(); lbNext(); });

  document.addEventListener('keydown', e => {
    if (!lb?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lbPrev();
    if (e.key === 'ArrowRight') lbNext();
  });

  // Swipe navigation (mobile) — ignore touches on the video controls
  let touchStartX = null;
  lb?.addEventListener('touchstart', e => {
    if (e.target === lbVid) return;
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  lb?.addEventListener('touchend', e => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 50) (dx < 0 ? lbNext() : lbPrev());
  }, { passive: true });

  // Back-to-top button: appears once the visitor has scrolled past the cover.
  const toTop = document.getElementById('back-to-top');
  if (toTop) {
    const onScroll = () => toTop.classList.toggle('visible', window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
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
      nextLink.href  = `project?id=${encodeURIComponent(next.id)}`;
      nextLink.textContent = 'Next';
      nextLink.style.visibility = 'visible';
    }
  }

  // Prev link (back button shows prev title if available) - the arrow itself
  // comes from .project-nav-back::before in CSS, not from this text.
  const backLink = document.getElementById('back-link');
  if (backLink && prev) {
    backLink.textContent = prev.title;
    backLink.href = `project?id=${encodeURIComponent(prev.id)}`;
  }
});

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val ?? '';
}

