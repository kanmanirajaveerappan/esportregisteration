/* =========================================================
   LORD ESPORTZ — Tournament JavaScript
   Tab filtering, registration flow, match countdowns
   ========================================================= */

/* ---------- Tournament tab filter ---------- */
function initTournamentTabs() {
  const tabs = document.querySelectorAll('.t-tab');
  const cards = document.querySelectorAll('[data-t-mode]');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const mode = tab.dataset.mode;
      cards.forEach(c => {
        c.style.display = (mode === 'all' || c.dataset.tMode === mode) ? '' : 'none';
      });
    });
  });
}

/* ---------- Registration step flow ---------- */
function initRegSteps() {
  const steps = document.querySelectorAll('.reg-step-content');
  const dots = document.querySelectorAll('.reg-step');
  if (!steps.length) return;
  let current = 0;
  const show = (i) => {
    steps.forEach((s, idx) => s.classList.toggle('hidden', idx !== i));
    dots.forEach((d, idx) => {
      d.classList.toggle('active', idx === i);
      d.classList.toggle('done', idx < i);
    });
  };
  show(0);
  document.querySelectorAll('[data-reg-next]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (current < steps.length - 1) { current++; show(current); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    });
  });
  document.querySelectorAll('[data-reg-prev]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (current > 0) { current--; show(current); }
    });
  });
}

/* ---------- Per-match countdowns ---------- */
function initMatchCountdowns() {
  const timers = document.querySelectorAll('[data-match-time]');
  if (!timers.length) return;
  const tick = () => {
    timers.forEach(el => {
      const target = new Date(el.dataset.matchTime).getTime();
      const diff = target - Date.now();
      if (diff <= 0) { el.textContent = 'LIVE NOW'; el.style.color = '#00ff64'; return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff / 3600000) % 24);
      const m = Math.floor((diff / 60000) % 60);
      const s = Math.floor((diff / 1000) % 60);
      el.textContent = `${d}d ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    });
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initTournamentTabs();
  initRegSteps();
  initMatchCountdowns();
});
