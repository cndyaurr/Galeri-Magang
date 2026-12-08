/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
export default function ForgotContent() {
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
                  {"Pemulihan Akses Akun"}
                </span>
              </div>
              <h1 data-design-text-token="display-lg" className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {" Kembali Terhubung dengan "}
                <span className="text-light-primary dark:text-dark-primary">
                  {"Peluang"}
                </span>
                {" Kariermu "}
              </h1>
              <p data-design-text-token="body-lg" className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
                {" Atur ulang kata sandi akun Rumah Magang kamu dengan aman agar dapat melanjutkan pendaftaran dan memantau lamaran magangmu. "}
              </p>
            </div>
          </div>
          <footer className="hidden sm:flex items-center gap-gutter-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <div className="flex items-center gap-gutter-xs">
              <svg className="w-4 h-4 text-light-secondary dark:text-dark-tertiary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"Tautan reset berlaku selama 30 menit demi keamanan akun"}
              </span>
            </div>
          </footer>
        </section>
        <section className="lg:col-span-6 flex items-center justify-center px-gutter-md py-gutter-xl sm:px-gutter-xl lg:px-section">
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="w-full max-w-md p-gutter-lg sm:p-gutter-xl rounded-lg bg-light-surface-container text-light-on-surface-container border border-light-outline-variant shadow-xs dark:bg-dark-surface-container dark:text-dark-on-surface-container dark:border-dark-outline-variant">
            <div className="mb-gutter-lg">
              <a href="/login" className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface transition-colors duration-state-change">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
                <span data-design-text-token="label-md">
                  {"Kembali ke halaman masuk"}
                </span>
              </a>
            </div>
            <header className="mb-gutter-lg">
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                {" Lupa kata sandi? "}
              </h2>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-gutter-xs text-pretty">
                {" Masukkan email yang terdaftar dan kami akan mengirimkan tautan untuk mengatur ulang kata sandi kamu. "}
              </p>
            </header>
            <form id="forgot-form" className="flex flex-col gap-gutter-md" noValidate>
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
                  <input id="reset-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="Masukkan email kamu" required className="w-full pl-11 pr-4 py-3 rounded-sm bg-light-surface-container-low text-light-on-surface placeholder:text-light-outline border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-hidden dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:placeholder:text-dark-outline dark:border-dark-outline-variant dark:focus:border-dark-primary dark:focus:ring-dark-primary font-body text-body-md transition-colors duration-state-change" />
                </div>
              </label>
              <div id="reset-feedback" role="status" className="hidden flex items-start gap-gutter-sm px-gutter-md py-3 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant">
                <svg className="w-5 h-5 text-light-secondary dark:text-dark-tertiary shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <p id="reset-feedback-text" data-design-text-token="body-sm" className="font-body text-body-sm" />
              </div>
              <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="submit" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 mt-gutter-xs rounded-sm bg-light-primary hover:bg-light-primary-hover active:scale-[0.99] text-light-on-primary dark:bg-dark-primary dark:hover:bg-dark-primary-hover dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2">
                <span data-design-text-token="label-lg">
                  {"Kirim Tautan Reset"}
                </span>
              </button>
            </form>
            <footer className="mt-gutter-lg text-center">
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {" Ingat kata sandi kamu? "}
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
