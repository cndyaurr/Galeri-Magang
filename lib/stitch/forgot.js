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
        const savedTheme = localStorage.getItem('rumah-magang-theme');
        if (savedTheme === 'dark') {
          applyTheme(true);
        }
      } catch (e) {}

      themeToggle.addEventListener('click', function () {
        const isDark = !root.classList.contains('dark');
        applyTheme(isDark);
        try {
          localStorage.setItem('rumah-magang-theme', isDark ? 'dark' : 'light');
        } catch (e) {}
      });

      const forgotForm = document.getElementById('forgot-form');
      const emailInput = document.getElementById('reset-email');
      const feedbackBox = document.getElementById('reset-feedback');
      const feedbackText = document.getElementById('reset-feedback-text');

      forgotForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const emailVal = emailInput.value.trim();

        feedbackBox.classList.remove('hidden');
        if (!emailVal) {
          feedbackText.textContent = 'Mohon masukkan alamat email yang terdaftar.';
          return;
        }
        feedbackText.textContent = 'Email valid. Pengiriman tautan belum tersambung ke server.';
      });
    })();
})();
}
