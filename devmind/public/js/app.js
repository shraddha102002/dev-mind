// ═══════════════════════════════════════════════════
// DevMind — Shared JavaScript Utilities
// ═══════════════════════════════════════════════════

// ── Custom Cursor ────────────────────────────────────
function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (!cursor || !ring) return;
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animCursor() {
    cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();
  document.querySelectorAll('a, button, .card, [data-hover]').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width = '56px'; ring.style.height = '56px'; ring.style.borderColor = 'rgba(124,92,252,0.8)'; });
    el.addEventListener('mouseleave', () => { ring.style.width = '36px'; ring.style.height = '36px'; ring.style.borderColor = 'rgba(124,92,252,0.5)'; });
  });
}

// ── Scroll Reveal ────────────────────────────────────
function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach((e, i) => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
    if (!el.style.transitionDelay) el.style.transitionDelay = (i % 4) * 0.07 + 's';
    observer.observe(el);
  });
}

// ── Navbar scroll effect ──────────────────────────────
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50));

  // Active link
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path || (path === '/' && a.getAttribute('href') === '/')) {
      a.classList.add('active');
    }
  });

  // Mobile menu
  const mobileBtn = document.getElementById('mobileBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  if (mobileBtn) mobileBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
  if (mobileClose) mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
}

// ── API helpers ───────────────────────────────────────
async function apiPost(url, data) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

async function apiGet(url) {
  const res = await fetch(url);
  return res.json();
}

// ── Waitlist form handler ─────────────────────────────
function initWaitlistForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Joining...';
    btn.disabled = true;

    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await apiPost('/api/waitlist', data);
      if (res.success) {
        showAlert(form, res.message, 'success');
        form.reset();
        const countEl = document.getElementById('waitlistCount');
        if (countEl) {
          const current = parseInt(countEl.textContent.replace(/,/g, ''));
          countEl.textContent = (current + 1).toLocaleString('en-IN');
        }
      } else {
        showAlert(form, res.error || 'Something went wrong', 'error');
      }
    } catch (err) {
      showAlert(form, 'Network error. Please try again.', 'error');
    }
    btn.textContent = originalText;
    btn.disabled = false;
  });
}

// ── Contact form handler ──────────────────────────────
function initContactForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...'; btn.disabled = true;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await apiPost('/api/contact', data);
      if (res.success) {
        showAlert(form, res.message, 'success');
        form.reset();
      } else {
        showAlert(form, res.error, 'error');
      }
    } catch (err) {
      showAlert(form, 'Network error. Please try again.', 'error');
    }
    btn.textContent = 'Send Message'; btn.disabled = false;
  });
}

// ── Alert helper ──────────────────────────────────────
function showAlert(container, message, type = 'info') {
  const existing = container.querySelector('.alert');
  if (existing) existing.remove();
  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.textContent = message;
  container.insertBefore(alert, container.firstChild);
  setTimeout(() => alert.remove(), 5000);
}

// ── Number counter animation ──────────────────────────
function animateCounter(el, target, prefix = '', suffix = '') {
  let current = 0;
  const step = target / 60;
  const iv = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = prefix + Math.floor(current).toLocaleString('en-IN') + suffix;
    if (current >= target) clearInterval(iv);
  }, 25);
}

// ── Load waitlist count ───────────────────────────────
async function loadWaitlistCount() {
  try {
    const data = await apiGet('/api/waitlist/count');
    document.querySelectorAll('[data-waitlist-count]').forEach(el => {
      el.textContent = data.count.toLocaleString('en-IN');
    });
  } catch (e) {}
}

// ── Init everything on DOMContentLoaded ──────────────
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initReveal();
  initNavbar();
  loadWaitlistCount();
});
