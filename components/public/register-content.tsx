/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
export default function RegisterContent() {
  return (
    <div className="gm gm-auth bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface font-body antialiased transition-colors duration-state-change ease-state-change min-h-screen">
      <div className="fixed top-gutter-md right-gutter-md sm:top-gutter-lg sm:right-gutter-lg z-30">
        <button id="theme-toggle" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Aktifkan mode gelap" aria-pressed="false" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container hover:bg-light-surface-container-low text-light-on-surface border border-light-outline-variant shadow-xs dark:bg-dark-surface-container dark:hover:bg-dark-surface-variant dark:text-dark-on-surface dark:border-dark-outline-variant transition-colors duration-state-change focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary">
          <svg id="icon-sun" className="w-5 h-5 hidden dark:block text-dark-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg id="icon-moon" className="w-5 h-5 block dark:hidden text-light-on-surface" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        </button>
      </div>
      <main className="relative z-0 overflow-hidden min-h-[1024px] grid grid-cols-1 lg:grid-cols-12" data-stitch-vh="min-h-[1024px]===min-h-screen">
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full -z-10 text-light-outline-variant dark:text-dark-outline-variant opacity-50" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <path d="M-120 260 C 260 120, 620 420, 980 240 C 1220 120, 1380 200, 1560 140" stroke="currentColor" strokeWidth="1.25" />
          <path d="M-80 580 C 320 440, 680 700, 1080 520 C 1280 430, 1420 500, 1580 440" stroke="currentColor" strokeWidth="1.25" />
          <path d="M-100 820 C 340 700, 740 880, 1140 740 C 1320 680, 1440 720, 1560 680" stroke="currentColor" strokeWidth="1" />
        </svg>
        <section className="lg:col-span-6 px-gutter-lg py-gutter-xl sm:px-gutter-xl lg:px-section lg:py-section flex flex-col justify-between gap-gutter-xl">
          <header className="flex items-center gap-gutter-sm">
            <a href="/" className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 flex items-center justify-center shrink-0">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBhbNxAFiTf2K0ehoEV26l2Ys6zwlefjWBKq91HEFzs2yHQdxWe-pXvNxtt2ZF-IhuzWxg1JJnLXG3D6Q9wmNTDBeQ-Hogk15__2z5KKUQWvDVZkstcYTsNVQfFvEtpJnVv5fdp8Wk6R0ZUYx8DM0N07uvuYInq0NV2i1hEV4OpcwyHDRBdlbmn0U7MvVXUS1nmii-bRzxHFBHd21StPaZdo6lKV0NEeYTtU_P9fml_ljvLRCjC1oTUUJY" alt="Logo Rumah Magang" className="w-full h-full object-contain" />
              </div>
              <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tracking-tight">
                {"Rumah Magang"}
              </span>
            </a>
          </header>
          <div className="flex flex-col gap-gutter-lg max-w-xl mx-auto lg:mx-0 w-full">
            <div className="overflow-hidden rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container shadow-xs">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQNY9d0__vZ8IzvyMoRcNCeCRljXyM60Rp_spuCUm1vM6BBPgRbgMDCLm_7CWemwcIVtPUcL83fDxvZXZAkrkL6gTCt25GNVVkG_Qv7eID3olCVFuj5ZTX1vx4DX9pt8IY7IBEausZLXMjPOfds2uOkNvSN6gBgxnWy2n2NaAzSGY0nGq2_ZsnLKnfSqJ_m8ktdVD69jxEKapCfoO-FA9tOun4P7xkBWAd2KfO8b7vI9HQsp8jhzXMqbSKsfZj" alt="Mahasiswa dan mentor profesional berkolaborasi di ruang kerja modern" className="w-full h-52 sm:h-64 lg:h-72 object-cover" />
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-xs self-start px-3 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                <span className="w-2 h-2 rounded-full bg-light-secondary dark:bg-dark-tertiary" />
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {"Mulai Perjalanan Kariermu"}
                </span>
              </div>
              <h1 data-design-text-token="display-lg" className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {" Buat Akun dan Temukan "}
                <span className="text-light-primary dark:text-dark-primary">
                  {"Magang"}
                </span>
                {" Terbaik "}
              </h1>
              <p data-design-text-token="body-lg" className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
                {" Lengkapi profil singkatmu untuk mengakses ratusan lowongan magang terverifikasi dan bimbingan mentor profesional. "}
              </p>
            </div>
          </div>
          <footer className="hidden sm:flex items-center gap-gutter-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <div className="flex items-center gap-gutter-xs">
              <svg className="w-4 h-4 text-light-secondary dark:text-dark-tertiary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"Gratis untuk mahasiswa dan lulusan baru di seluruh Indonesia"}
              </span>
            </div>
          </footer>
        </section>
        <section className="lg:col-span-6 flex items-center justify-center px-gutter-md py-gutter-xl sm:px-gutter-xl lg:px-section">
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="w-full max-w-md p-gutter-lg sm:p-gutter-xl rounded-lg bg-light-surface-container text-light-on-surface-container border border-light-outline-variant shadow-xs dark:bg-dark-surface-container dark:text-dark-on-surface-container dark:border-dark-outline-variant">
            <header className="mb-gutter-lg">
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                {" Daftar akun baru "}
              </h2>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-gutter-xs">
                {" Lengkapi data dirimu untuk memulai "}
              </p>
            </header>
            <form id="register-form" className="flex flex-col gap-gutter-md" noValidate>
              <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-sm w-full">
                <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {"Nama Lengkap"}
                </span>
                <div className="relative flex items-center">
                  <span aria-hidden="true" className="absolute left-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none flex items-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input id="full-name" name="fullName" type="text" autoComplete="name" placeholder="Masukkan nama lengkap" required className="w-full pl-11 pr-4 py-3 rounded-sm bg-light-surface-container-low text-light-on-surface placeholder:text-light-outline border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-hidden dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:placeholder:text-dark-outline dark:border-dark-outline-variant dark:focus:border-dark-primary dark:focus:ring-dark-primary font-body text-body-md transition-colors duration-state-change" />
                </div>
              </label>
              <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-sm w-full">
                <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {"Email"}
                </span>
                <div className="relative flex items-center">
                  <span aria-hidden="true" className="absolute left-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none flex items-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <input id="email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="Masukkan email kamu" required className="w-full pl-11 pr-4 py-3 rounded-sm bg-light-surface-container-low text-light-on-surface placeholder:text-light-outline border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-hidden dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:placeholder:text-dark-outline dark:border-dark-outline-variant dark:focus:border-dark-primary dark:focus:ring-dark-primary font-body text-body-md transition-colors duration-state-change" />
                </div>
              </label>
              <div data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-sm w-full">
                <label htmlFor="password" data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {"Kata Sandi"}
                </label>
                <div className="relative flex items-center">
                  <span aria-hidden="true" className="absolute left-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none flex items-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <input id="password" name="password" type="password" autoComplete="new-password" placeholder="Buat kata sandi" required className="w-full pl-11 pr-11 py-3 rounded-sm bg-light-surface-container-low text-light-on-surface placeholder:text-light-outline border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-hidden dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:placeholder:text-dark-outline dark:border-dark-outline-variant dark:focus:border-dark-primary dark:focus:ring-dark-primary font-body text-body-md transition-colors duration-state-change" />
                  <button type="button" data-toggle-target="password" aria-label="Tampilkan kata sandi" aria-pressed="false" className="password-toggle absolute right-3 p-1 rounded-xs text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change">
                    <svg className="eye-open w-5 h-5 block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <svg className="eye-closed w-5 h-5 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                      <line x1="2" x2="22" y1="2" y2="22" />
                    </svg>
                  </button>
                </div>
              </div>
              <div data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-sm w-full">
                <label htmlFor="confirm-password" data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {"Konfirmasi Kata Sandi"}
                </label>
                <div className="relative flex items-center">
                  <span aria-hidden="true" className="absolute left-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none flex items-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <input id="confirm-password" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Ulangi kata sandi" required className="w-full pl-11 pr-11 py-3 rounded-sm bg-light-surface-container-low text-light-on-surface placeholder:text-light-outline border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-hidden dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:placeholder:text-dark-outline dark:border-dark-outline-variant dark:focus:border-dark-primary dark:focus:ring-dark-primary font-body text-body-md transition-colors duration-state-change" />
                  <button type="button" data-toggle-target="confirm-password" aria-label="Tampilkan konfirmasi kata sandi" aria-pressed="false" className="password-toggle absolute right-3 p-1 rounded-xs text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change">
                    <svg className="eye-open w-5 h-5 block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <svg className="eye-closed w-5 h-5 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                      <line x1="2" x2="22" y1="2" y2="22" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="pt-gutter-xs">
                <label data-component-id="checkbox-standard" data-component-type="checkbox" data-component-variant="standard" className="inline-flex items-start gap-gutter-sm cursor-pointer select-none">
                  <input id="agree-terms" type="checkbox" name="terms" defaultValue="accepted" className="mt-0.5 w-4 h-4 rounded-xs border-light-outline bg-light-surface-container-low text-light-primary focus:ring-light-primary focus:ring-offset-0 dark:border-dark-outline dark:bg-dark-surface-container-low dark:text-dark-primary dark:focus:ring-dark-primary transition-colors duration-state-change cursor-pointer" />
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {" Saya menyetujui "}
                    <a href="#syarat" className="font-label text-light-primary dark:text-dark-primary hover:underline">
                      {"Syarat & Ketentuan"}
                    </a>
                    {" serta "}
                    <a href="#privasi" className="font-label text-light-primary dark:text-dark-primary hover:underline">
                      {"Kebijakan Privasi"}
                    </a>
                    {". "}
                  </span>
                </label>
              </div>
              <p id="register-feedback" role="status" className="hidden font-body text-body-sm px-3 py-2 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant" />
              <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="submit" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 mt-gutter-xs rounded-sm bg-light-primary hover:bg-light-primary-hover active:scale-[0.99] text-light-on-primary dark:bg-dark-primary dark:hover:bg-dark-primary-hover dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2">
                <span data-design-text-token="label-lg">
                  {"Daftar"}
                </span>
              </button>
              <div className="relative flex items-center py-gutter-xs" role="separator" aria-label="atau">
                <div className="grow border-t border-light-outline-variant dark:border-dark-outline-variant" />
                <span data-design-text-token="body-sm" className="flex-shrink mx-gutter-md font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {"atau"}
                </span>
                <div className="grow border-t border-light-outline-variant dark:border-dark-outline-variant" />
              </div>
              <button id="google-register-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-light-surface-container hover:bg-light-surface-container-low active:scale-[0.99] text-light-on-surface border border-light-outline-variant dark:bg-dark-surface-container dark:hover:bg-dark-surface-variant dark:text-dark-on-surface dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary">
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span data-design-text-token="label-lg">
                  {"Daftar dengan Google"}
                </span>
              </button>
            </form>
            <footer className="mt-gutter-lg text-center">
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {" Sudah punya akun? "}
                <a href="/login" data-design-text-token="label-md" className="font-label text-label-md text-light-primary hover:text-light-primary-hover dark:text-dark-primary dark:hover:text-dark-primary-hover hover:underline ml-1 transition-colors duration-state-change">
                  {"Masuk di sini"}
                </a>
              </p>
            </footer>
          </article>
        </section>
      </main>
    </div>
  );
}
