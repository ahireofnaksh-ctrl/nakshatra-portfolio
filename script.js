// 1. 60-element 3D animated hearts grid
const heartGrid = document.getElementById('heartGrid');

if (heartGrid) {
  const heartSVG = (id) => `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="heartGrad-${id}" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ff99c8" />
          <stop offset="45%" stop-color="#ff2e88" />
          <stop offset="100%" stop-color="#9b1d5e" />
        </radialGradient>
        <radialGradient id="shine-${id}" cx="30%" cy="28%" r="28%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.85)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <path
        d="M50 88 C20 68 8 48 8 30 C8 16 19 6 33 6 C41 6 47 10 50 16 C53 10 59 6 67 6 C81 6 92 16 92 30 C92 48 80 68 50 88 Z"
        fill="url(#heartGrad-${id})"
      />
      <path
        d="M50 88 C20 68 8 48 8 30 C8 16 19 6 33 6 C41 6 47 10 50 16 C53 10 59 6 67 6 C81 6 92 16 92 30 C92 48 80 68 50 88 Z"
        fill="url(#shine-${id})"
      />
    </svg>
  `;

  for (let i = 0; i < 60; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-3d';
    heart.style.animationDelay = `${(i % 10) * 0.12 + Math.floor(i / 10) * 0.18}s`;
    heart.innerHTML = heartSVG(i);
    heartGrid.appendChild(heart);
  }
}

// 2. Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

// 3. Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// 4. Toast helper
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

// 5. Copy email button
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email || 'nakshatra.ahire9106@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = 'Copied!';
      showToast('Email copied to clipboard');
      setTimeout(() => { copyEmailBtn.textContent = 'Copy'; }, 1800);
    } catch {
      showToast('Copy manually: ' + email);
    }
  });
}

// 6. Placeholder project links feedback
document.querySelectorAll('.placeholder-link').forEach((link) => {
  if (link.getAttribute('href') === '#') {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const label = link.dataset.label || 'Project link';
      showToast(`${label} — add your URL in index.html`);
    });
  }
});

// 7. Contact form handling (Formspree-ready)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const action = contactForm.getAttribute('action') || '';
    if (action.includes('YOUR_FORM_ID')) {
      if (formStatus) {
        formStatus.textContent = 'Add your Formspree form ID in index.html to enable live submissions.';
      }
      showToast('Formspree ID not set yet');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    try {
      const response = await fetch(action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        contactForm.reset();
        if (formStatus) formStatus.textContent = 'Message sent! Thanks for reaching out.';
        showToast('Message sent');
      } else if (formStatus) {
        formStatus.textContent = 'Could not send right now. Please email directly.';
      }
    } catch {
      if (formStatus) formStatus.textContent = 'Network error. Please try again.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

// 8. Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
