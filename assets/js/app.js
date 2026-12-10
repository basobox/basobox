/* Basobox Minimal JS (~2.2 KB) - Univers UX + Light/Dark Theme Switcher */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Light / Dark Theme Toggle (Sun / Moon)
  const themeBtn = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;

  const updateThemeAria = (theme) => {
    if (!themeBtn) return;
    const isDark = theme === 'dark';
    themeBtn.setAttribute('aria-label', isDark ? 'Ganti ke Light Mode' : 'Ganti ke Dark Mode');
    themeBtn.setAttribute('title', isDark ? 'Light Mode' : 'Dark Mode');
  };

  updateThemeAria(root.getAttribute('data-theme') || 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('basobox-theme', next);
      updateThemeAria(next);
    });
  }

  // 2. Mobile Navigation Toggle
  const navBtn = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');
  if (navBtn && navMenu) {
    navBtn.addEventListener('click', () => {
      const expanded = navBtn.getAttribute('aria-expanded') === 'true';
      navBtn.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('is-open');
    });
  }

  // 3. Hero Typing Effect
  const typedEl = document.querySelector('[data-typed]');
  if (typedEl) {
    const phrases = (typedEl.getAttribute('data-typed') || '')
      .split('|')
      .map(s => s.trim())
      .filter(Boolean);

    if (phrases.length > 0) {
      let phraseIdx = 0;
      let charIdx = 0;
      let isDeleting = false;

      const tick = () => {
        const current = phrases[phraseIdx];
        if (!isDeleting) {
          charIdx++;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            isDeleting = true;
            setTimeout(tick, 1800);
            return;
          }
          setTimeout(tick, 75);
        } else {
          charIdx--;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            setTimeout(tick, 400);
            return;
          }
          setTimeout(tick, 40);
        }
      };
      tick();
    }
  }

  // 4. Works Pagination Switcher
  const workItems = Array.from(document.querySelectorAll('[data-work-item]'));
  const prevBtn = document.querySelector('[data-works-prev]');
  const nextBtn = document.querySelector('[data-works-next]');

  if (workItems.length > 3 && prevBtn && nextBtn) {
    let page = 0;
    const perPage = 3;
    const totalPages = Math.ceil(workItems.length / perPage);

    const renderPage = () => {
      const start = page * perPage;
      const end = start + perPage;
      workItems.forEach((item, idx) => {
        item.classList.toggle('is-hidden', idx < start || idx >= end);
      });
    };

    prevBtn.addEventListener('click', () => {
      page = (page - 1 + totalPages) % totalPages;
      renderPage();
    });

    nextBtn.addEventListener('click', () => {
      page = (page + 1) % totalPages;
      renderPage();
    });

    renderPage();
  }
});
