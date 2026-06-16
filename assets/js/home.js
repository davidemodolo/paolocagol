document.addEventListener('DOMContentLoaded', () => {
  const projects = window.PROJECTS || [];
  const featured = projects.filter(p => p.featured && !p.private);

  // ── Hero slideshow ──
  const SLIDE_DURATION = 3000; // ms per slide

  const slides = featured.filter(p => p.cover).map(p => ({
    src: p.cover,
    id: p.id
  }));

  const heroLink = document.getElementById('hero-link');
  const heroRing = document.getElementById('hero-progress-ring');
  const imgA     = document.getElementById('hero-img-a');
  const imgB     = document.getElementById('hero-img-b');

  if (imgA && imgB && slides.length) {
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
      inactiveEl.src = slides[slideIdx].src;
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
      heroLink.href = `project.html?id=${encodeURIComponent(slides[slideIdx].id)}`;
      startTimer();
    }

    // Init first slide
    imgA.src = slides[0].src;
    heroLink.href = `project.html?id=${encodeURIComponent(slides[0].id)}`;
    startTimer();

    // Handle tab visibility — pause on hidden, resume on visible
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopTimer();
      } else {
        startTimer();
      }
    });

  } else if (imgA && slides.length === 1) {
    imgA.src = slides[0].src;
    heroLink.href = `project.html?id=${encodeURIComponent(slides[0].id)}`;
    const prog = document.getElementById('hero-progress');
    if (prog) prog.style.display = 'none';
  }

  // ── Project cards ──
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

