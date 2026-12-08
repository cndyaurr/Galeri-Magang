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

      const passwordInput = document.getElementById('password');
      const togglePasswordBtn = document.getElementById('toggle-password');
      const eyeOpen = document.getElementById('eye-open');
      const eyeClosed = document.getElementById('eye-closed');

      togglePasswordBtn.addEventListener('click', function () {
        const isHidden = passwordInput.type === 'password';
        passwordInput.type = isHidden ? 'text' : 'password';
        togglePasswordBtn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
        togglePasswordBtn.setAttribute('aria-label', isHidden ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
        eyeOpen.classList.toggle('hidden', isHidden);
        eyeOpen.classList.toggle('block', !isHidden);
        eyeClosed.classList.toggle('hidden', !isHidden);
        eyeClosed.classList.toggle('block', isHidden);
      });

      const loginForm = document.getElementById('login-form');
      const emailInput = document.getElementById('email');
      const feedbackEl = document.getElementById('form-feedback');

      loginForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const emailVal = emailInput.value.trim();
        const passVal = passwordInput.value;

        feedbackEl.classList.remove('hidden');
        if (!emailVal || !passVal) {
          feedbackEl.textContent = 'Mohon lengkapi email dan kata sandi kamu untuk melanjutkan.';
          return;
        }
        feedbackEl.textContent = 'Memproses...';
        fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emailVal, password: passVal })
        })
          .then((res) => res.json())
          .then((data) => { feedbackEl.textContent = data.message; })
          .catch(() => { feedbackEl.textContent = 'Tidak dapat terhubung ke server.'; });
      });
    })();
})();
}
