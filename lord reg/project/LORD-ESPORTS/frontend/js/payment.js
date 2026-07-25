/* =========================================================
   LORD ESPORTZ — Payment JavaScript
   UPI copy, QR generation, screenshot upload, success
   ========================================================= */

/* ---------- Copy UPI ID ---------- */
function initCopyUPI() {
  const btn = document.getElementById('copyUpi');
  const upi = document.getElementById('upiId');
  if (!btn || !upi) return;
  btn.addEventListener('click', () => {
    navigator.clipboard?.writeText(upi.textContent.trim());
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
    setTimeout(() => { btn.innerHTML = orig; }, 1500);
  });
}

/* ---------- Generate QR (placeholder grid) ---------- */
function initQR() {
  const box = document.getElementById('qrCode');
  if (!box) return;
  /* Build a faux QR pattern using CSS grid */
  const size = 21;
  let html = '';
  for (let i = 0; i < size * size; i++) {
    /* Deterministic pattern based on index */
    const r = Math.floor(i / size);
    const c = i % size;
    const corner = (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
    const fill = corner
      ? ((r === 0 || r === 6 || c === 0 || c === 6 || (r > 1 && r < 5 && c > 1 && c < 5)))
      : ((r * 7 + c * 3) % 3 === 0);
    html += `<div style="background:${fill ? '#0a0a0a' : 'transparent'}"></div>`;
  }
  box.style.display = 'grid';
  box.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  box.style.gap = '0';
  box.innerHTML = html;
}

/* ---------- Screenshot upload preview ---------- */
function initUploadPreview() {
  const box = document.getElementById('uploadBox');
  const input = document.getElementById('uploadInput');
  const preview = document.getElementById('uploadPreview');
  if (!box || !input) return;
  box.addEventListener('click', () => input.click());
  input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file || !preview) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      preview.innerHTML = `<img src="${e.target.result}" alt="Payment screenshot" style="width:100%;border-radius:10px;margin-top:1rem">`;
      preview.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- Payment steps ---------- */
function initPaymentSteps() {
  const steps = document.querySelectorAll('.pay-step');
  if (!steps.length) return;
  const dots = document.querySelectorAll('.reg-step');
  let current = 0;
  const show = (i) => {
    steps.forEach((s, idx) => s.classList.toggle('hidden', idx !== i));
    dots.forEach((d, idx) => {
      d.classList.toggle('active', idx === i);
      d.classList.toggle('done', idx < i);
    });
  };
  show(0);
  document.querySelectorAll('[data-pay-next]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (current < steps.length - 1) { current++; show(current); }
    });
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initCopyUPI();
  initQR();
  initUploadPreview();
  initPaymentSteps();
});
