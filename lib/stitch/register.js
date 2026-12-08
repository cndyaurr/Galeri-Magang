/* Interaksi asli dari design-reference. */
export default function init() {
(function () {
(function () {
      const root = document.documentElement;
      const themeToggle = document.getElementById('theme-toggle');

      function applyTheme(isDark) {
        if (isDark) {
          root.classList.add('dark');
          themeToggle.setAttribute('aria-label', 'Aktifkan mode terang');
          themeToggle.setAttribute('aria-pressed', 'true');
        } else {
          root.classList.remove('dark');
          themeToggle.setAttribute('aria-label', 'Aktifkan mode gelap');
          themeToggle.setAttribute('aria-pressed', 'false');
        }
      }

      try {
        const savedTheme = localStorage.getItem('gm-theme');
        if (savedTheme === 'dark') {
          applyTheme(true);
        }
      } catch (e) {}

      themeToggle.addEventListener('click', function () {
        const isDark = !root.classList.contains('dark');
        applyTheme(isDark);
        try {
          localStorage.setItem('gm-theme', isDark ? 'dark' : 'light');
        } catch (e) {}
      });

      document.querySelectorAll('.password-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const targetId = btn.getAttribute('data-toggle-target');
          const input = document.getElementById(targetId);
          if (!input) return;
          const isHidden = input.type === 'password';
          input.type = isHidden ? 'text' : 'password';
          btn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
          const eyeOpen = btn.querySelector('.eye-open');
          const eyeClosed = btn.querySelector('.eye-closed');
          if (eyeOpen && eyeClosed) {
            eyeOpen.classList.toggle('hidden', isHidden);
            eyeOpen.classList.toggle('block', !isHidden);
            eyeClosed.classList.toggle('hidden', !isHidden);
            eyeClosed.classList.toggle('block', isHidden);
          }
        });
      });

      const registerForm = document.getElementById('register-form');
      const nameInput = document.getElementById('full-name');
      const emailInput = document.getElementById('email');
      const passwordInput = document.getElementById('password');
      const confirmInput = document.getElementById('confirm-password');
      const termsCheckbox = document.getElementById('agree-terms');
      const feedbackEl = document.getElementById('register-feedback');

      registerForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const passVal = passwordInput.value;
        const confirmVal = confirmInput.value;

        feedbackEl.classList.remove('hidden');
        if (!nameVal || !emailVal || !passVal || !confirmVal) {
          feedbackEl.textContent = 'Mohon lengkapi semua kolom pendaftaran.';
          return;
        }
        if (passVal !== confirmVal) {
          feedbackEl.textContent = 'Konfirmasi kata sandi tidak cocok.';
          return;
        }
        if (!termsCheckbox.checked) {
          feedbackEl.textContent = 'Mohon setujui Syarat & Ketentuan terlebih dahulu.';
          return;
        }
        feedbackEl.textContent = 'Memproses...';
        fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fullName: nameVal, email: emailVal, password: passVal })
        })
          .then((res) => res.json())
          .then((data) => { feedbackEl.textContent = data.message; })
          .catch(() => { feedbackEl.textContent = 'Tidak dapat terhubung ke server.'; });
      });
    })();
})();
}
