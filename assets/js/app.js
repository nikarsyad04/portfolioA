/* ==========================================================================
   NIK ARSYAD PORTFOLIO — CORE INTERACTIVE ENGINE
   Demonstrates: Consistency, Immediate Feedback, Command Language (CLI),
   Menu Selection, User Control & Freedom (Theme Toggle), Keyboard Shortcuts.
   ========================================================================== */

(function () {
  const PAGES = [
    { id: 'home', num: '01', title: 'Overview', href: 'index.html' },
    { id: 'academics', num: '02', title: 'Academics', href: 'academics.html' },
    { id: 'experience', num: '03', title: 'Experience', href: 'experience.html' },
    { id: 'projects', num: '04', title: 'Projects', href: 'projects.html' },
    { id: 'qualities', num: '05', title: 'Qualities', href: 'qualities.html' },
    { id: 'hci', num: '06', title: 'HCI Lab', href: 'hci-design.html' },
    { id: 'contact', num: '07', title: 'Contact', href: 'contact.html' }
  ];

  // Determine current page id from body[data-page]
  const currentPageId = document.body.getAttribute('data-page') || 'home';
  const currentPageIndex = Math.max(0, PAGES.findIndex(p => p.id === currentPageId));
  const currentPage = PAGES[currentPageIndex];

  // ------------------------------------------------------------------------
  // 1. Theme Initialization (User Control & Freedom)
  // ------------------------------------------------------------------------
  const savedTheme = localStorage.getItem('nik-portfolio-theme') || 'dark';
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
            <button type="button" class="icon-btn" id="open-cli-btn" title="Open Interactive CLI Terminal (Ctrl+K)">
              <span style="font-family:var(--font-mono);color:var(--accent-primary);">&gt;_</span>
              <span>CLI</span>
              <span class="kbd-hint">Ctrl+K</span>
            </button>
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
            <a href="index.html">~/portfolio</a>
            <span>/</span>
            <span class="current">${currentPage.title.toLowerCase()}</span>
          </div>
          <div class="page-pill-indicator">
            <span>Page ${currentPageIndex + 1} of ${PAGES.length}</span>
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
            <a href="hci-design.html">HCI Architecture</a>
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
  // 5. Interactive Command Palette / CLI Terminal (Command Language Style)
  // ------------------------------------------------------------------------
  const cliBackdrop = document.createElement('div');
  cliBackdrop.className = 'modal-backdrop cli-modal';
  cliBackdrop.id = 'cli-modal';
  cliBackdrop.setAttribute('role', 'dialog');
  cliBackdrop.setAttribute('aria-modal', 'true');
  cliBackdrop.setAttribute('aria-label', 'Portfolio Interactive Terminal');
  cliBackdrop.innerHTML = `
    <div class="modal-dialog cli-dialog">
      <div class="cli-header">
        <span>nikarsyad@utem-ftmk:~/${currentPage.id} — Interactive CLI</span>
        <button type="button" class="icon-btn" id="close-cli-btn" style="height:28px;padding:0 8px;background:#1e293b;color:#f8fafc;border-color:rgba(148,163,184,0.3);">ESC</button>
      </div>
      <div class="cli-body" id="cli-output">
        <div style="color:#22d3ee;">Welcome to Nik Arsyad's Interactive Portfolio Shell (v1.0).</div>
        <div style="color:#94a3b8;">Demonstrating HCI <strong>Command Language</strong> interaction style. Type <span style="color:#10b981;">help</span> or click a quick command below.</div>
      </div>
      <div class="cli-quick-cmds">
        <button type="button" class="cli-chip" data-cmd="help">help</button>
        <button type="button" class="cli-chip" data-cmd="whoami">whoami</button>
        <button type="button" class="cli-chip" data-cmd="academics">academics</button>
        <button type="button" class="cli-chip" data-cmd="projects">projects</button>
        <button type="button" class="cli-chip" data-cmd="skills">skills</button>
        <button type="button" class="cli-chip" data-cmd="theme">theme</button>
        <button type="button" class="cli-chip" data-cmd="goto hci">goto hci</button>
      </div>
      <form class="cli-input-row" id="cli-form">
        <span style="color:#10b981;font-family:var(--font-mono);font-weight:700;">$</span>
        <input type="text" id="cli-input" placeholder="Type command (e.g., whoami, goto projects, help)..." autocomplete="off" />
      </form>
    </div>
  `;
  document.body.appendChild(cliBackdrop);

  const cliOutput = document.getElementById('cli-output');
  const cliInput = document.getElementById('cli-input');
  const cliForm = document.getElementById('cli-form');

  function openCli() {
    cliBackdrop.classList.add('open');
    setTimeout(() => cliInput && cliInput.focus(), 60);
  }

  function closeCli() {
    cliBackdrop.classList.remove('open');
  }

  const openCliBtn = document.getElementById('open-cli-btn');
  if (openCliBtn) openCliBtn.addEventListener('click', openCli);
  document.getElementById('close-cli-btn').addEventListener('click', closeCli);
  cliBackdrop.addEventListener('click', (e) => {
    if (e.target === cliBackdrop) closeCli();
  });

  function printCli(html) {
    const line = document.createElement('div');
    line.innerHTML = html;
    cliOutput.appendChild(line);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  }

  function runCliCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    printCli(`<span style="color:#10b981;">$</span> <span style="color:#f8fafc;">${raw}</span>`);

    if (cmd === 'help') {
      printCli(`<div style="color:#cbd5e1;line-height:1.6;">
        Available commands:<br>
        • <span style="color:#22d3ee;">whoami</span> — Display personal &amp; academic profile<br>
        • <span style="color:#22d3ee;">academics</span> — View UTeM &amp; PSMZA CGPA summary<br>
        • <span style="color:#22d3ee;">projects</span> — List major systems &amp; security reports<br>
        • <span style="color:#22d3ee;">skills</span> — List technical stacks &amp; languages<br>
        • <span style="color:#22d3ee;">goto &lt;page&gt;</span> — Navigate (home, academics, experience, projects, qualities, hci, contact)<br>
        • <span style="color:#22d3ee;">theme</span> — Toggle Dark / Light theme<br>
        • <span style="color:#22d3ee;">clear</span> — Clear terminal output
      </div>`);
    } else if (cmd === 'whoami') {
      printCli(`<span style="color:#cbd5e1;">Nik Arsyad bin Abdul Ghani | Matric: B032510601 | BITS @ FTMK UTeM | Seremban, Negeri Sembilan | nik.arsyad04@gmail.com</span>`);
    } else if (cmd === 'academics') {
      printCli(`<span style="color:#cbd5e1;">[2025–Present] UTeM — Bachelor of CS (Software Development) (Hons) · CGPA 3.70 (Sem 1)<br>[2022–2024] PSMZA — Diploma in Digital Technology (DDT) · CGPA 3.57</span>`);
    } else if (cmd === 'projects') {
      printCli(`<span style="color:#cbd5e1;">1. MyTaskHelper (C++ / MySQL / .ics — UTeM Workshop 1)<br>2. Geng Plastik Ija (GPI) Management System (PHP 8.1 / MySQL — PSMZA FYP)<br>3. OWASP WackoPicko Pentest &amp; CTF SQLi Writeups (NetbyteSEC)<br>4. Laravel Jetstream Inertia Zoom Portal (Docker / Vue.js / PrimeVue)</span>`);
    } else if (cmd === 'skills') {
      printCli(`<span style="color:#cbd5e1;">Code: C++, PHP, Laravel, Vue.js, Python, SQL, HTML/CSS, Tailwind<br>Cyber: Nmap, Burp Suite, OWASP, Kali Linux, LFI/XSS/SQLi<br>Systems: Docker, VMware, vSphere, Custom PC Hardware &amp; Thermal Tuning</span>`);
    } else if (cmd === 'theme') {
      const curr = document.documentElement.getAttribute('data-theme');
      const next = curr === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      printCli(`<span style="color:#10b981;">Theme switched to ${next} mode.</span>`);
    } else if (cmd === 'clear') {
      cliOutput.innerHTML = '';
    } else if (cmd.startsWith('goto ')) {
      const target = cmd.replace('goto ', '').trim();
      const match = PAGES.find(p => p.id === target || p.title.toLowerCase().includes(target));
      if (match) {
        printCli(`<span style="color:#22d3ee;">Navigating to ${match.title} (${match.href})...</span>`);
        setTimeout(() => { window.location.href = match.href; }, 350);
      } else {
        printCli(`<span style="color:#f43f5e;">Unknown page "${target}". Try: home, academics, experience, projects, qualities, hci, contact.</span>`);
      }
    } else {
      printCli(`<span style="color:#f43f5e;">Command not found: "${cmd}". Type "help" for available commands.</span>`);
    }
  }

  cliForm.addEventListener('submit', (e) => {
    e.preventDefault();
    runCliCommand(cliInput.value);
    cliInput.value = '';
  });

  cliBackdrop.querySelectorAll('.cli-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      runCliCommand(btn.getAttribute('data-cmd'));
    });
  });

  // Global keyboard shortcuts (Ctrl+K for CLI, ESC to close modals)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cliBackdrop.classList.contains('open')) closeCli();
      else openCli();
    } else if (e.key === 'Escape') {
      closeCli();
      document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
    }
  });
})();
