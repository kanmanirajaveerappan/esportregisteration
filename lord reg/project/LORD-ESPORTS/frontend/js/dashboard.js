/* =========================================================
   LORD ESPORTZ — Dashboard JavaScript
   Sidebar, charts, quick stats animation
   ========================================================= */

/* ---------- Animate stat counters ---------- */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const dur = 1200;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const val = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = val.toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* ---------- Render simple bar chart ---------- */
function renderChart() {
  const wrap = document.getElementById('chartBars');
  if (!wrap) return;
  const data = [
    { label: 'Mon', val: 65 },
    { label: 'Tue', val: 80 },
    { label: 'Wed', val: 45 },
    { label: 'Thu', val: 90 },
    { label: 'Fri', val: 75 },
    { label: 'Sat', val: 95 },
    { label: 'Sun', val: 60 },
  ];
  wrap.innerHTML = data.map(d => `
    <div class="chart-bar" style="height:${d.val}%">
      <span class="bar-val">${d.val}</span>
      <span class="bar-label">${d.label}</span>
    </div>`).join('');
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  animateCounters();
  renderChart();
});
