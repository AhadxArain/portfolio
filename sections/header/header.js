function initHeaderSection() {
  const openBtn = document.getElementById('open-menu-btn');
  const closeBtn = document.getElementById('close-menu-btn');
  const overlay = document.getElementById('menu-overlay');
  const header = document.getElementById('site-header');

  if (!openBtn || !closeBtn || !overlay) return;
  if (header?.dataset.headerInitialized === 'true') return;
  if (header) header.dataset.headerInitialized = 'true';

  const overlayLinks = overlay.querySelectorAll('.overlay-link');
  const sections = document.querySelectorAll('section[id]');

  /* ── open / close ── */
  const openMenu = () => {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    openBtn.querySelector('.plus-icon').style.transform = 'rotate(45deg)';
  };

  const closeMenu = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    openBtn.querySelector('.plus-icon').style.transform = 'rotate(0deg)';
  };

  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);

  /* close on link click */
  overlayLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  /* close on Escape key */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeMenu();
    }
  });

  /* ── scrollspy ── */
  const updateActive = () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 300) {
        current = section.getAttribute('id');
      }
    });
    overlayLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.nav === current);
    });
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  updateActive();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHeaderSection);
} else {
  initHeaderSection();
}