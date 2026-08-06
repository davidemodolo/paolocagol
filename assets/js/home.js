document.addEventListener('DOMContentLoaded', () => {
  const projects = window.PROJECTS || [];
  const featured = projects.filter(p => p.featured && !p.private);

  // ── Hero slideshow ──
  const SLIDE_DURATION = 5000; // ms per slide
  const HERO_SIZES = '100vw';

  const slides = featured.filter(p => p.cover).map(p => ({
    src: p.cover,
    id: p.id
  }));

  const heroLink = document.getElementById('hero-link');
  const heroRing = document.getElementById('hero-progress-ring');
  const imgA     = document.getElementById('hero-img-a');
  const imgB     = document.getElementById('hero-img-b');

  // Warm the cache for the upcoming slide so the transition never
  // animates onto a still-loading image.
  function preloadSlide(idx) {
    const s = slides[idx % slides.length];
    const im = new Image();
    if (isDerivable(s.src)) {
      im.sizes  = HERO_SIZES;
      im.srcset = srcsetFor(s.src);
    } else {
      im.src = s.src;
    }
  }

  if (imgA && slides.length) {
    setResponsiveImg(imgA, slides[0].src, HERO_SIZES);
    heroLink.href = `project?id=${encodeURIComponent(slides[0].id)}`;

    if (imgB && slides.length > 1) {
      const CIRC = 94.25; // 2*pi*15
      let slideIdx = 0;
      let activeEl = imgA;
      let inactiveEl = imgB;
      let startTime = 0;
      let rafId;

      function drawRing(elapsed) {
        if (!heroRing) return;
        const frac = Math.min(elapsed / SLIDE_DURATION, 1);
        heroRing.style.strokeDashoffset = CIRC * (1 - frac);
      }

      function tick(now) {
        const elapsed = now - startTime;
        drawRing(elapsed);
        if (elapsed >= SLIDE_DURATION) {
          advanceSlide();
        } else {
          rafId = requestAnimationFrame(tick);
        }
      }

      function startTimer() {
        startTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }

      function stopTimer() {
        if (rafId) cancelAnimationFrame(rafId);
      }

      function advanceSlide() {
        slideIdx = (slideIdx + 1) % slides.length;
        setResponsiveImg(inactiveEl, slides[slideIdx].src, HERO_SIZES);
        // Snap inactive to start position (right) without triggering transition
        inactiveEl.style.transition = 'none';
        inactiveEl.classList.remove('exit');
        inactiveEl.offsetHeight;
        inactiveEl.style.transition = '';
        // Animate current out to the left, new in from the right
        activeEl.classList.remove('active');
        activeEl.classList.add('exit');
        inactiveEl.classList.add('active');
        [activeEl, inactiveEl] = [inactiveEl, activeEl];
        heroLink.href = `project?id=${encodeURIComponent(slides[slideIdx].id)}`;
        preloadSlide(slideIdx + 1);
        startTimer();
      }

      preloadSlide(1);
      startTimer();

      // Handle tab visibility — pause on hidden, resume on visible
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          stopTimer();
        } else {
          startTimer();
        }
      });

    } else {
      // Single slide: no rotation, hide the progress ring
      const prog = document.getElementById('hero-progress');
      if (prog) prog.style.display = 'none';
    }
  }

  // ── Project cards ──
  const container = document.getElementById('featured-projects');
  const countEl   = document.getElementById('featured-count');
  if (!container) return;

  if (countEl) {
    const n = String(featured.length).padStart(3, '0');
    countEl.textContent = n;
  }

  // Still images only (no video) - used to cycle the card thumbnail on hover,
  // the same way the hero rotates through featured covers.
  const isStillImage = src => !/\.(mp4|webm|mov)$/i.test(src);

  // The hero only ever crossfades between cover shots, which are all similarly
  // composed keyframes - that's why it never looks jumpy. A project's raw
  // gallery mixes those in with breakdowns/layouts/sketches, and crossfading
  // into one of those reads as a jump cut no matter how gentle the timing is.
  // Prefer only the hero-like shots for the hover cycle; fall back to the raw
  // list if a project doesn't have enough of them.
  const NOT_HERO_LIKE = /layout|blockout|breakdown|sketch|callout|orto|lookdev|exploration|thumbnail|floorplan/i;
  const isHeroLike = src => !NOT_HERO_LIKE.test(src);

  featured.forEach((p, i) => {
    const card = document.createElement('a');
    card.href      = `project?id=${encodeURIComponent(p.id)}`;
    card.className = 'project-card reveal';
    card.style.transitionDelay = `${i * 0.08}s`;

    // homeSlides, when set, is an explicit curated order (1-indexed positions
    // into [cover, ...gallery]) and takes over entirely - no auto-filtering.
    const combined = [p.cover, ...(p.gallery || [])];
    let slides;
    if (Array.isArray(p.homeSlides) && p.homeSlides.length) {
      slides = p.homeSlides.map(n => combined[n - 1]).filter(Boolean);
    } else {
      const stills  = combined.filter(Boolean).filter(isStillImage);
      const curated = stills.filter(isHeroLike);
      slides = (curated.length > 1 ? curated : stills).slice(0, 5);
    }

    card.innerHTML = `
      <div class="card-image">
        ${slides.length
          ? slides.map((src, si) => imgTag(src, p.title, {
              sizes: '100vw',
              eager: i === 0 && si === 0,
              className: 'card-slide' + (si === 0 ? ' active' : ''),
            })).join('')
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

    // Warm the cache for the non-cover slides so the crossfade never pops in
    // mid-transition the first time a visitor hovers.
    slides.slice(1).forEach(src => {
      const im = new Image();
      if (isDerivable(src)) {
        im.sizes  = '100vw';
        im.srcset = srcsetFor(src);
      } else {
        im.src = src;
      }
    });

    // Crossfade through the project's stills while hovered, like the hero -
    // slow and gentle, not a flicker.
    const CARD_SLIDE_MS = 2200;
    if (slides.length > 1) {
      const slideEls = card.querySelectorAll('.card-slide');
      let slideIdx = 0;
      let cardTimer = null;
      card.addEventListener('mouseenter', () => {
        cardTimer = setInterval(() => {
          slideEls[slideIdx].classList.remove('active');
          slideIdx = (slideIdx + 1) % slideEls.length;
          slideEls[slideIdx].classList.add('active');
        }, CARD_SLIDE_MS);
      });
      card.addEventListener('mouseleave', () => {
        clearInterval(cardTimer);
        slideEls.forEach((el, si) => el.classList.toggle('active', si === 0));
        slideIdx = 0;
      });
    }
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
