/* =========================================================
   LORD ESPORTZ — Notification JavaScript
   Mark read, filter, live notification simulation
   ========================================================= */

/* ---------- Mark notification as read ---------- */
function initMarkRead() {
  document.querySelectorAll('.notif-item').forEach(item => {
    item.addEventListener('click', () => {
      item.classList.remove('unread');
      const dot = item.querySelector('.notif-dot');
      if (dot) dot.style.display = 'none';
    });
  });
}

/* ---------- Filter notifications ---------- */
function initNotifFilter() {
  const btns = document.querySelectorAll('.notif-filter');
  const items = document.querySelectorAll('.notif-item');
  if (!btns.length) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const type = btn.dataset.notifType;
      items.forEach(it => {
        it.style.display = (type === 'all' || it.dataset.notifCat === type) ? '' : 'none';
      });
    });
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initMarkRead();
  initNotifFilter();
});
