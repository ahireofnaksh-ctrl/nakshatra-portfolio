/* =========================================================================
   nakshatra.dev — Vanilla JavaScript Interactions
   - Sticky navbar border & active section scroll-spy
   - Accessible mobile hamburger menu
   - Smooth scroll-reveal animations (IntersectionObserver)
   - Copy email helper + toast notifications
   - Placeholder project link notice
   - Formspree contact form submission with validation & feedback
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('year');

  // Keep footer copyright year current
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* -----------------------------------------------------------------------
     Toast Helper
     ----------------------------------------------------------------------- */
  let toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3000);
  }

  /* -----------------------------------------------------------------------
     Sticky Header Scroll State
     ----------------------------------------------------------------------- */
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* -----------------------------------------------------------------------
     Mobile Hamburger Menu
     ----------------------------------------------------------------------- */
  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.hidden = !isOpen;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    // Close menu when a link inside is clicked
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    // Close menu if viewport widens past mobile breakpoint
    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) {
        setMenuOpen(false);
      }
    });
  }

  /* -----------------------------------------------------------------------
     Active Section Scroll-Spy
     ----------------------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* -----------------------------------------------------------------------
     Scroll Reveal Animations
     ----------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* -----------------------------------------------------------------------
     Placeholder Project Links Feedback
     (Once you replace href="#" with real URLs, remove class "placeholder-link")
     ----------------------------------------------------------------------- */
  document.querySelectorAll('.placeholder-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (link.getAttribute('href') === '#') {
        event.preventDefault();
        const label = link.getAttribute('data-label') || 'This link';
        showToast(`${label} — add your live URL in index.html`);
      }
    });
  });

  /* -----------------------------------------------------------------------
     Copy Email Button
     ----------------------------------------------------------------------- */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email');
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied';
        showToast('Email copied to clipboard');
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        // Fallback when clipboard API is unavailable
        showToast(`Email: ${email}`);
      }
    });
  }

  /* -----------------------------------------------------------------------
     Contact Form — Formspree Integration with Validation
     ----------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  function setStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.remove('is-success', 'is-error');
    if (type) {
      formStatus.classList.add(type === 'success' ? 'is-success' : 'is-error');
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const nameInput = contactForm.elements.namedItem('name');
      const emailInput = contactForm.elements.namedItem('email');
      const messageInput = contactForm.elements.namedItem('message');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        setStatus('Please fill in your name, email, and message.', 'error');
        return;
      }

      if (!emailPattern.test(email)) {
        setStatus('Please enter a valid email address.', 'error');
        if (emailInput) emailInput.focus();
        return;
      }

      const action = contactForm.getAttribute('action') || '';

      // Friendly notice if the Formspree placeholder hasn't been replaced yet
      if (action.includes('YOUR_FORM_ID')) {
        setStatus(
          'Form ready! Replace YOUR_FORM_ID in index.html with your Formspree ID to enable sending.',
          'success'
        );
        showToast('Add your Formspree ID to go live');
        return;
      }

      const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      setStatus('');

      try {
        const response = await fetch(action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' },
        });

        if (response.ok) {
          contactForm.reset();
          setStatus('Thanks for reaching out! Your message has been sent.', 'success');
          showToast('Message sent successfully');
        } else {
          const data = await response.json().catch(() => null);
          const errMsg =
            data && Array.isArray(data.errors) && data.errors.length
              ? data.errors.map((e) => e.message).join(', ')
              : 'Something went wrong. Please email me directly instead.';
          setStatus(errMsg, 'error');
        }
      } catch {
        setStatus('Network error. Please try again or email me directly.', 'error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
        }
      }
    });
  }
});
