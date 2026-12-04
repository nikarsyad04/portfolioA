/* ==========================================================================
   NIK ARSYAD PORTFOLIO — CORE INTERACTIVE ENGINE
   Demonstrates: Consistency, Immediate Feedback, Menu Selection,
   User Control & Freedom (Theme Toggle), Keyboard Shortcuts.
   ========================================================================== */

(function () {
  const PAGES = [
    { id: 'home', num: '01', title: 'Overview', href: 'index.html' },
    { id: 'academics', num: '02', title: 'Academics', href: 'academics.html' },
    { id: 'experience', num: '03', title: 'Experience', href: 'experience.html' },
    { id: 'projects', num: '04', title: 'Projects', href: 'projects.html' },
    { id: 'qualities', num: '05', title: 'Qualities', href: 'qualities.html' },
    { id: 'contact', num: '06', title: 'Contact', href: 'contact.html' }
  ];

  // Determine current page id from body[data-page]
  const currentPageId = document.body.getAttribute('data-page') || 'home';
  const currentPageIndex = Math.max(0, PAGES.findIndex(p => p.id === currentPageId));
  const currentPage = PAGES[currentPageIndex];

  // ------------------------------------------------------------------------
  // 1. Theme Initialization (User Control & Freedom)
  // ------------------------------------------------------------------------
  const savedTheme = localStorage.getItem('nik-portfolio-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nik-portfolio-theme', theme);
    const label = document.getElementById('theme-toggle-label');
    if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
  }

  // ------------------------------------------------------------------------
  // 2. Toast Notification System (Norman's Feedback Principle)
  // ------------------------------------------------------------------------
  let toastStack = document.querySelector('.toast-stack');
  if (!toastStack) {
    toastStack = document.createElement('div');
    toastStack.className = 'toast-stack';
    toastStack.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastStack);
  }

  window.showToast = function (message, duration = 2600) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span style="color: var(--accent-secondary); font-weight:700;">✓</span><span>${message}</span>`;
    toastStack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 180ms ease';
      setTimeout(() => el.remove(), 200);
    }, duration);
  };

  window.copyText = function (text, label = 'Copied to clipboard') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        window.showToast(`${label}: ${text}`);
      }).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  };

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      window.showToast(`${label}: ${text}`);
    } catch (e) {
      window.showToast('Copy failed — please copy manually');
    }
    ta.remove();
  }

  // ------------------------------------------------------------------------
  // 3. Inject Consistent Header, Breadcrumb Context Bar, Pager & Footer
  // ------------------------------------------------------------------------
  const headerMount = document.getElementById('site-header-mount');
  if (headerMount) {
    const navItemsHtml = PAGES.map(p => {
      const isActive = p.id === currentPageId ? 'active' : '';
      return `<li><a href="${p.href}" class="${isActive}" ${isActive ? 'aria-current="page"' : ''}>${p.title}</a></li>`;
    }).join('');

    const dotsHtml = PAGES.map((p, idx) => {
      return `<span class="page-dot ${idx === currentPageIndex ? 'active' : ''}" title="${p.num}. ${p.title}"></span>`;
    }).join('');

    headerMount.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <header class="site-header">
        <div class="container nav-inner">
          <a href="index.html" class="brand" aria-label="Nik Arsyad Portfolio Home">
            <span class="brand-mark">NA</span>
            <span class="brand-text">
              <span class="brand-name">Nik Arsyad</span>
              <span class="brand-sub">B032510601 · UTeM BITS</span>
            </span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul class="nav-links" id="primary-nav-links">
              ${navItemsHtml}
            </ul>
          </nav>

          <div class="nav-actions">
            <button type="button" class="icon-btn" id="theme-toggle-btn" title="Toggle Dark/Light Mode">
              <span id="theme-toggle-icon">◐</span>
              <span id="theme-toggle-label">${savedTheme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu" aria-expanded="false">
              ☰
            </button>
          </div>
        </div>
      </header>
      <div class="page-context-bar">
        <div class="container context-inner">
          <div class="breadcrumbs" aria-label="Breadcrumb">
            <a href="index.html">Portfolio</a>
            <span>/</span>
            <span class="current">${currentPage.title}</span>
          </div>
          <div class="page-pill-indicator">
            <span>${currentPageIndex + 1} / ${PAGES.length}</span>
            <div class="page-dots">${dotsHtml}</div>
          </div>
        </div>
      </div>
    `;
  }

  // Inject Prev / Next Pager
  const pagerMount = document.getElementById('page-pager-mount');
  if (pagerMount) {
    const prev = currentPageIndex > 0 ? PAGES[currentPageIndex - 1] : null;
    const next = currentPageIndex < PAGES.length - 1 ? PAGES[currentPageIndex + 1] : null;
    pagerMount.innerHTML = `
      <div class="page-pager">
        ${prev ? `
          <a href="${prev.href}" class="pager-link">
            <span class="pager-dir">← Previous Page (${prev.num})</span>
            <span class="pager-title">${prev.title}</span>
          </a>` : '<div></div>'}
        ${next ? `
          <a href="${next.href}" class="pager-link" style="text-align:right;">
            <span class="pager-dir">Next Page (${next.num}) →</span>
            <span class="pager-title">${next.title}</span>
          </a>` : '<div></div>'}
      </div>
    `;
  }

  // Inject Consistent Footer
  const footerMount = document.getElementById('site-footer-mount');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-inner">
          <div>
            <strong>Nik Arsyad bin Abdul Ghani</strong> · Software Development (UTeM BITS) &amp; Digital Technology (PSMZA DDT)
          </div>
          <div class="footer-links">
            <a href="mailto:nik.arsyad04@gmail.com">nik.arsyad04@gmail.com</a>
            <a href="https://www.linkedin.com/in/nikarsyad04/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="projects.html">Projects</a>
            <a href="contact.html">Contact</a>
          </div>
        </div>
      </footer>
    `;
  }

  // ------------------------------------------------------------------------
  // 4. Header Controls & Mobile Menu
  // ------------------------------------------------------------------------
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme');
      const next = curr === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      window.showToast(`Switched to ${next} mode`);
    });
  }

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('primary-nav-links');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // ------------------------------------------------------------------------
  // 5. Global keyboard shortcut (ESC to close modals)
  // ------------------------------------------------------------------------
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
    }
  });
})();
