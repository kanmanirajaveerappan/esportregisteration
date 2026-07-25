/* =========================================================
   LORD ESPORTZ — Login/Signup JavaScript
   Form validation, password toggle, OTP flow
   ========================================================= */

/* ---------- Toggle password visibility ---------- */
function initPasswordToggles() {
  document.querySelectorAll('[data-toggle-pw]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.togglePw);
      if (!target) return;
      const icon = btn.querySelector('i');
      if (target.type === 'password') {
        target.type = 'text';
        icon.className = 'fa-solid fa-eye-slash';
      } else {
        target.type = 'password';
        icon.className = 'fa-solid fa-eye';
      }
    });
  });
}

/* ---------- Password strength meter ---------- */
function initPasswordStrength() {
  const input = document.getElementById('password');
  const bar = document.getElementById('pwStrength');
  if (!input || !bar) return;
  input.addEventListener('input', () => {
    const v = input.value;
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const pct = (score / 4) * 100;
    bar.style.width = pct + '%';
    bar.style.background = score <= 1 ? 'var(--red)' : score <= 2 ? 'var(--orange)' : '#00ff64';
  });
}

/* ---------- OTP input auto-advance ---------- */
function initOTP() {
  const inputs = document.querySelectorAll('.otp-input');
  if (!inputs.length) return;
  inputs.forEach((inp, i) => {
    inp.addEventListener('input', () => {
      if (inp.value && i < inputs.length - 1) inputs[i + 1].focus();
    });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !inp.value && i > 0) inputs[i - 1].focus();
    });
  });
}

/* ---------- Forgot password step navigation ---------- */
function initForgotSteps() {
  const steps = document.querySelectorAll('.forgot-step');
  if (!steps.length) return;
  const dots = document.querySelectorAll('.auth-step');
  let current = 0;
  const show = (i) => {
    steps.forEach((s, idx) => s.classList.toggle('hidden', idx !== i));
    dots.forEach((d, idx) => d.classList.toggle('active', idx <= i));
  };
  show(0);
  document.querySelectorAll('[data-next-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (current < steps.length - 1) { current++; show(current); }
    });
  });
  document.querySelectorAll('[data-prev-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (current > 0) { current--; show(current); }
    });
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initPasswordToggles();
  initPasswordStrength();
  initOTP();
  initForgotSteps();
});
