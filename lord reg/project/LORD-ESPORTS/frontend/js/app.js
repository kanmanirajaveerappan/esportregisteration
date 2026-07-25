/* =========================================================
   LORD ESPORTZ — Main JavaScript
   Shared logic: navbar/footer injection, loader, cursor,
   scroll reveal, countdown, FAQ, gallery, forms
   ========================================================= */

/* ---------- Config ---------- */
const LORD = {
  /* Tournament target date for countdown */
  countdownTarget: '2026-08-15T18:00:00',
  /* Nav links (shared across pages) */
  navLinks: [
    { label: 'Home', href: 'index.html' },
    { label: 'Tournaments', href: 'registertournament.html' },
    { label: 'Schedule', href: 'matchschedule.html' },
    { label: 'Teams', href: 'team.html' },
    { label: 'Leaderboard', href: 'leaderboard.html' },
    { label: 'Gallery', href: 'gallery.html' },
    { label: 'About', href: 'about.html' },
  ],
  /* Footer columns */
  footerCols: [
    { title: 'Tournaments', links: ['Free Fire', 'BGMI', 'Valorant', 'Custom Rooms', 'Match Schedule'] },
    { title: 'Players', links: ['Leaderboard', 'Hall of Fame', 'Team Rankings', 'Create Team', 'Join Team'] },
    { title: 'Company', links: ['About Us', 'News', 'Announcements', 'Partners', 'Contact'] },
    { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Fair Play Rules', 'Refund Policy', 'FAQ'] },
  ],
};

/* ---------- Determine relative paths ---------- */
/* Pages in /dashboard need ../ prefix for frontend links */
function relPrefix() {
  const path = window.location.pathname;
  return path.includes('/dashboard/') ? '../' : '';
}

/* ---------- Inject Navbar ---------- */
function injectNavbar() {
  const p = relPrefix();
  const links = LORD.navLinks.map(l =>
    `<a class="nav-link" href="${p}${l.href}">${l.label}</a>`
  ).join('');
  const html = `
    <header class="navbar" id="navbar">
      <div class="nav-inner">
        <a href="${p}index.html" class="nav-logo">
          <div class="logo-mark">
            <img src="${p}img/lo.png" alt="LORD ESPORTZ logo">
          </div>
          <div class="logo-text"><span class="l1">LORD</span> <span class="l2">ESPORTZ</span></div>
        </a>
        <nav class="nav-links" id="navLinks">${links}</nav>
        <div class="nav-actions">
          <a href="${p}login.html" class="btn-ghost btn-sm">Login</a>
          <a href="${p}signin.html" class="btn-lord btn-sm"><span>Register</span></a>
        </div>
        <button class="nav-toggle" id="navToggle" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
      </div>
    </header>`;
  document.body.insertAdjacentHTML('afterbegin', html);
}

/* ---------- Inject Footer ---------- */
function injectFooter() {
  const p = relPrefix();
  const cols = LORD.footerCols.map(c => `
    <div>
      <h4>${c.title}</h4>
      <ul>${c.links.map(l => `<li><a href="#">${l}</a></li>`).join('')}</ul>
    </div>`).join('');
  const html = `
    <footer class="footer">
      <div class="container">
        <div class="footer-brand">
          <a href="${p}index.html" class="nav-logo">
            <div class="logo-mark">
              <img src="${p}img/lo.png" alt="LORD ESPORTZ logo">
            </div>
            <div class="logo-text"><span class="l1">LORD</span> <span class="l2">ESPORTZ</span></div>
          </a>
          <p>LORD ESPORTZ is India's premium esports tournament platform. Built by gamers, for gamers.</p>
          <div class="footer-social">
            <a href="#" aria-label="Twitter"><i class="fa-brands fa-twitter"></i></a>
            <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
            <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="#" aria-label="Discord"><i class="fa-brands fa-discord"></i></a>
          </div>
        </div>
        ${cols}
      </div>
      <div class="footer-bottom">
        <p>© 2026 LORD ESPORTZ. All rights reserved.</p>
        <p>Designed for champions. Play fair. Play hard.</p>
      </div>
    </footer>`;
  document.body.insertAdjacentHTML('beforeend', html);
}

/* ---------- Inject Loader, Cursor, Back-to-top, Embers, BG ---------- */
function injectChrome() {
  const html = `
    <div class="loader-screen" id="loader">
      <div class="loader-ring"></div>
      <div class="loader-text"><span>LORD</span> <span>ESPORTZ</span></div>
    </div>
    <div class="lord-cursor" id="cursor"></div>
    <button class="back-top" id="backTop" aria-label="Back to top"><i class="fa-solid fa-chevron-up"></i></button>
    <div class="battlefield-bg"></div>
    <div class="embers" id="embers"></div>`;
  document.body.insertAdjacentHTML('afterbegin', html);
  /* Generate embers */
  const em = document.getElementById('embers');
  if (em) {
    for (let i = 0; i < 28; i++) {
      const s = document.createElement('span');
      s.className = 'ember';
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDuration = (6 + Math.random() * 8) + 's';
      s.style.animationDelay = Math.random() * 8 + 's';
      const sz = 2 + Math.random() * 3;
      s.style.width = sz + 'px';
      s.style.height = sz + 'px';
      em.appendChild(s);
    }
  }
}

/* ---------- Navbar scroll + mobile toggle ---------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });
  if (toggle) {
    toggle.addEventListener('click', () => navbar.classList.toggle('nav-mobile-open'));
  }
}

/* ---------- Custom cursor ---------- */
function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor || window.matchMedia('(max-width: 768px)').matches) return;
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .gallery-item, .filter-btn')) cursor.classList.add('grow');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .gallery-item, .filter-btn')) cursor.classList.remove('grow');
  });
}

/* ---------- Loader ---------- */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 600);
  });
  /* Fallback */
  setTimeout(() => loader.classList.add('hidden'), 2000);
}

/* ---------- Back to top ---------- */
function initBackTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) btn.classList.add('show');
    else btn.classList.remove('show');
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- Back navigation button ---------- */
function initBackNavigation() {
  const header = document.querySelector('.dash-header');
  if (!header) return;
  if (document.getElementById('dashBackBtn')) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'dashBackBtn';
  button.className = 'btn-ghost dash-back-btn';
  button.innerHTML = '<i class="fa-solid fa-arrow-left"></i> Back';
  if (window.history.length > 1) {
    button.addEventListener('click', () => window.history.back());
  } else {
    button.style.opacity = '0.5';
    button.style.cursor = 'not-allowed';
    button.disabled = true;
  }
  header.insertBefore(button, header.firstChild);
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

/* ---------- Countdown ---------- */
function initCountdown() {
  const box = document.getElementById('countdown');
  if (!box) return;
  const parts = box.querySelectorAll('.count-num');
  const tick = () => {
    const diff = new Date(LORD.countdownTarget).getTime() - Date.now();
    if (diff <= 0) { parts.forEach(p => p.textContent = '00'); return; }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff / 3600000) % 24);
    const m = Math.floor((diff / 60000) % 60);
    const s = Math.floor((diff / 1000) % 60);
    const vals = [d, h, m, s];
    parts.forEach((p, i) => p.textContent = String(vals[i]).padStart(2, '0'));
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- FAQ Accordion ---------- */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;
  faqItems.forEach((item) => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });
}

/* ---------- Gallery filter + lightbox ---------- */
function initGallery() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.gallery-item');
  if (!filterBtns.length && !items.length) return;
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        items.forEach(it => {
          if (cat === 'all' || it.dataset.cat === cat) it.style.display = '';
          else it.style.display = 'none';
        });
      });
    });
  }
  /* Lightbox */
  if (items.length && !document.getElementById('lightbox')) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.id = 'lightbox';
    lb.innerHTML = `<span class="lb-close"><i class="fa-solid fa-xmark"></i></span><img src="" alt="Gallery image">`;
    document.body.appendChild(lb);
    const lbImg = lb.querySelector('img');
    items.forEach(it => {
      it.addEventListener('click', () => {
        lbImg.src = it.querySelector('img').src;
        lb.classList.add('show');
      });
    });
    lb.addEventListener('click', () => lb.classList.remove('show'));
  }
}

/* ---------- Generic form handler (demo) ---------- */
function initForms() {
  const forms = document.querySelectorAll('form[data-lord-form]');
  if (!forms.length) return;
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const alertBox = form.querySelector('.form-alert');
      const msg = form.dataset.successMsg || 'Success! Action completed.';
      if (alertBox) {
        alertBox.innerHTML = `<div class="alert alert-success"><i class="fa-solid fa-circle-check"></i> ${msg}</div>`;
      }
      if (form.dataset.redirect) {
        setTimeout(() => { window.location.href = form.dataset.redirect; }, 1000);
      }
    });
  });
}

/* ---------- Dashboard sidebar toggle ---------- */
function initDashboard() {
  const sidebar = document.getElementById('dashSidebar');
  const toggle = document.getElementById('dashToggle');
  if (sidebar && toggle) {
    toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    /* Close on outside click (mobile) */
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 992 && !sidebar.contains(e.target) && !toggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }
}

/* ---------- Settings tabs ---------- */
function initSettingsTabs() {
  const tabs = document.querySelectorAll('.settings-tab');
  const panels = document.querySelectorAll('.settings-panel');
  if (!tabs.length || !panels.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      panels.forEach(p => p.classList.add('hidden'));
      const panel = document.getElementById(tab.dataset.tab);
      if (panel) panel.classList.remove('hidden');
    });
  });
}

/* ---------- Inject Dashboard Sidebar ---------- */
function injectDashboardSidebar() {
  const slot = document.getElementById('dashSidebarSlot');
  if (!slot) return;
  const links = [
    { section: 'Main', items: [
      { icon: 'fa-gauge-high', label: 'Dashboard', href: 'dashboard.html' },
      { icon: 'fa-user', label: 'Profile', href: 'profile.html' },
      { icon: 'fa-wallet', label: 'Wallet', href: 'wallet.html' },
      { icon: 'fa-bell', label: 'Notifications', href: 'notification.html' },
    ]},
    { section: 'Tournaments', items: [
      { icon: 'fa-trophy', label: 'Tournaments', href: 'tournaments.html' },
      { icon: 'fa-circle-info', label: 'Tournament Details', href: 'tournamentdetails.html' },
      { icon: 'fa-calendar', label: 'Match Schedule', href: '../matchschedule.html' },
      { icon: 'fa-list-check', label: 'Rules', href: '../tournamentrules.html' },
    ]},
    { section: 'Teams', items: [
      { icon: 'fa-users', label: 'My Team', href: 'myteam.html' },
      { icon: 'fa-plus', label: 'Create Team', href: 'createteam.html' },
      { icon: 'fa-user-plus', label: 'Join Team', href: 'jointeam.html' },
      { icon: 'fa-ranking-star', label: 'Leaderboard', href: 'leaderboard.html' },
    ]},
    { section: 'Account', items: [
      { icon: 'fa-gear', label: 'Settings', href: 'settings.html' },
      { icon: 'fa-handshake', label: 'Partners', href: 'partner.html' },
      { icon: 'fa-credit-card', label: 'Payment', href: 'payment.html' },
      { icon: 'fa-headset', label: 'Support', href: 'support.html' },
    ]},
  ];
  const current = window.location.pathname.split('/').pop();
  let html = '<aside class="dash-sidebar" id="dashSidebar"><div class="dash-user">' +
    '<div class="avatar"><img src="https://images.pexels.com/photos/3785084/pexels-photo-3785084.jpeg?auto=compress&cs=tinysrgb&w=200" alt="Player"></div>' +
    '<h4>GhostReaper</h4><p>Pro Player · Rank #1</p></div><nav class="dash-nav">';
  links.forEach(group => {
    html += `<div class="dash-section-label">${group.section}</div>`;
    group.items.forEach(item => {
      const active = item.href === current || (item.href === 'dashboard.html' && current === '') ? ' active' : '';
      html += `<a class="dash-link${active}" href="${item.href}"><i class="fa-solid ${item.icon}"></i> ${item.label}</a>`;
    });
  });
  html += '</nav></aside>';
  slot.outerHTML = html;
  /* Add mobile toggle button */
  if (!document.getElementById('dashToggle')) {
    const toggle = document.createElement('button');
    toggle.className = 'dash-toggle';
    toggle.id = 'dashToggle';
    toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    toggle.setAttribute('aria-label', 'Menu');
    document.body.appendChild(toggle);
  }
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  injectChrome();
  injectNavbar();
  injectDashboardSidebar();
  injectFooter();
  initLoader();
  initNavbar();
  initCursor();
  initBackTop();
  initBackNavigation();
  initReveal();
  initCountdown();
  initFAQ();
  initGallery();
  initForms();
  initDashboard();
  initSettingsTabs();
});
