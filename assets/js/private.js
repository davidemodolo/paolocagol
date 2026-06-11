// Dev-only password check using sessionStorage.
// On Hetzner, private.php handles auth server-side — this file is for Live Server preview only.
// Change DEV_PASSWORD to whatever you want to use during local development.

const DEV_PASSWORD = 'demo';
const SESSION_KEY  = 'private_access';

document.addEventListener('DOMContentLoaded', () => {
  const lockEl    = document.getElementById('private-lock');
  const contentEl = document.getElementById('private-content');
  const form      = document.getElementById('private-form');
  const errorEl   = document.getElementById('private-error');
  const logoutBtn = document.getElementById('private-logout');
  const gridEl    = document.getElementById('private-grid');
  const countEl   = document.getElementById('private-count');

  function isAuthed() { return sessionStorage.getItem(SESSION_KEY) === '1'; }

  function showContent() {
    lockEl.style.display    = 'none';
    contentEl.style.display = '';

    const privateProjects = window.PRIVATE_PROJECTS || [];
    if (countEl) countEl.textContent = `${privateProjects.length} projects`;

    if (!gridEl) return;
    if (!privateProjects.length) {
      gridEl.innerHTML = '<p style="color:var(--text-muted);font-family:var(--font-mono);font-size:.62rem;letter-spacing:.2em;grid-column:1/-1;padding:4rem 0">No private projects added yet.</p>';
      return;
    }

    privateProjects.forEach(p => {
      const el = document.createElement('div');
      el.className = 'work-item';
      el.innerHTML = `
        <img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">
        <div class="work-item-overlay">
          <p class="work-item-title">${esc(p.title)}</p>
          <p class="work-item-meta">${esc(p.category)} · ${esc(p.year)}</p>
        </div>
      `;
      gridEl.appendChild(el);
    });
  }

  // Check current state
  if (isAuthed()) {
    showContent();
  }

  // Password submit
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const pw = document.getElementById('private-password')?.value || '';
    if (pw === DEV_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, '1');
      errorEl && (errorEl.style.display = 'none');
      showContent();
    } else {
      errorEl && (errorEl.style.display = '');
    }
  });

  // Logout
  logoutBtn?.addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    lockEl.style.display    = '';
    contentEl.style.display = 'none';
  });
});

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
