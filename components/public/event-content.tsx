/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
export default function EventContent() {
  return (
    <div className="gm bg-surface font-body-md text-body-md text-on-surface antialiased relative overflow-x-clip">
      <svg className="inline-defs-container" aria-hidden="true" style={{position: "absolute", width: "0", height: "0", overflow: "hidden"} as React.CSSProperties} />
      <main className="w-full pt-20 bg-surface min-h-[calc(100vh-80px)]">
        <div className="flex flex-col w-full relative overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none -z-10" />
          <div className="absolute top-80 -right-32 w-[520px] h-[520px] rounded-full bg-tertiary-fixed/35 blur-3xl pointer-events-none -z-10" />
          <div className="absolute top-[48%] -left-36 w-[460px] h-[460px] rounded-full bg-primary-fixed/25 blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-40 right-10 w-96 h-96 rounded-full bg-secondary-container/30 blur-3xl pointer-events-none -z-10" />
          <div className="absolute inset-x-0 top-16 h-[720px] pointer-events-none overflow-hidden -z-10 select-none opacity-85">
            <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 720" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="waveTerraAmber" x1="0%" x2="100%" y1="0%" y2="80%">
                  <stop offset="0%" stopColor="#8a4730" stopOpacity="0.45" />
                  <stop offset="48%" stopColor="#e5c370" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#57633d" stopOpacity="0.38" />
                </linearGradient>
                <linearGradient id="waveSageTerra" x1="100%" x2="0%" y1="20%" y2="100%">
                  <stop offset="0%" stopColor="#57633d" stopOpacity="0.3" />
                  <stop offset="55%" stopColor="#8b6f25" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#a85f46" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              <path d="M-80,180 C260,70 420,380 720,240 C1020,100 1200,320 1520,190" stroke="url(#waveTerraAmber)" strokeLinecap="round" strokeWidth="4.2" />
              <path d="M-60,340 C210,480 500,200 840,360 C1140,510 1340,240 1530,380" stroke="url(#waveSageTerra)" strokeDasharray="8 12" strokeLinecap="round" strokeWidth="4.5" />
              <circle className="fill-primary animate-pulse" cx="720" cy="240" r="7" />
              <circle className="stroke-primary/40 stroke-2 fill-none" cx="720" cy="240" r="14" />
              <circle className="fill-tertiary-container" cx="340" cy="180" r="5" />
              <circle className="fill-secondary" cx="1140" cy="510" r="6" />
              <circle className="stroke-secondary/35 stroke-2 fill-none" cx="1140" cy="510" r="12" />
            </svg>
          </div>
          <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin pt-10 pb-12 w-full flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-space-xs px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/10 via-tertiary-fixed/30 to-secondary/10 shadow-xs mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">
                {"Jejak Kolaborasi & Agenda Resmi"}
              </span>
            </div>
            <h1 className="font-display-xl text-display-xl text-on-surface tracking-tight uppercase max-w-4xl">
              {" EVENT & KEMITRAAN "}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mt-4 leading-relaxed font-normal">
              {" Menjembatani dunia pendidikan dan dunia kerja. Membangun kemitraan dari kampus ke kampus, dari sekolah ke industri. Inilah jejak Rumah Magang membuka jalan karir generasi muda. "}
            </p>
            <div className="w-full mt-10 max-w-5xl bg-surface-container-lowest/85 backdrop-blur-md rounded-2xl shadow-md p-4 sm:p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2" id="eventFilterGroup">
                <button className="filter-btn active-filter px-4 py-2 rounded-xl font-label-md text-label-md transition-all shadow-xs bg-primary text-on-primary" data-filter="all" type="button">
                  {" Semua Agenda "}
                  <span className="ml-1 opacity-80">
                    {"(8)"}
                  </span>
                </button>
                <button className="filter-btn px-4 py-2 rounded-xl font-label-md text-label-md transition-all bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface" data-filter="kampus" type="button">
                  {" Universitas & Kampus "}
                  <span className="ml-1 text-primary">
                    {"(5)"}
                  </span>
                </button>
                <button className="filter-btn px-4 py-2 rounded-xl font-label-md text-label-md transition-all bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface" data-filter="vokasi" type="button">
                  {" SMK & Vokasi "}
                  <span className="ml-1 text-primary">
                    {"(2)"}
                  </span>
                </button>
                <button className="filter-btn px-4 py-2 rounded-xl font-label-md text-label-md transition-all bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface" data-filter="sertifikasi" type="button">
                  {" Pelatihan & Sertifikasi "}
                  <span className="ml-1 text-primary">
                    {"(1)"}
                  </span>
                </button>
              </div>
              <div className="relative min-w-[260px] lg:w-72">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  {"search"}
                </span>
                <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low focus:bg-surface-container-lowest text-on-surface font-body-sm text-body-sm placeholder:text-on-surface-variant/60 outline-hidden transition-all focus:ring-2 focus:ring-primary/25 shadow-inner" id="eventSearchInput" placeholder="Cari instansi atau topik..." type="text" />
                <button className="hidden absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary" id="clearSearchBtn" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    {"close"}
                  </span>
                </button>
              </div>
            </div>
          </section>
          <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin py-4 w-full">
            <div className="flex items-center justify-between pb-6 font-label-md text-label-md text-on-surface-variant">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
                <span>
                  {"Arsip Resmi Kemitraan Wilayah Surabaya & Jawa Timur"}
                </span>
              </div>
              <div className="hidden sm:block text-body-sm font-body-sm text-on-surface-variant/75">
                {" Menampilkan "}
                <span className="font-semibold text-primary" id="displayedCount">
                  {"8"}
                </span>
                {" dari 8 agenda "}
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg" id="eventsGrid">
              <article className="event-card group relative rounded-2xl p-6 sm:p-7 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden flex flex-col justify-between border border-[#53433e]/30" data-category="vokasi" style={{background: "linear-gradient(135deg, rgb(43, 29, 24) 0%, rgb(58, 39, 32) 50%, rgb(37, 24, 20) 100%)"} as React.CSSProperties}>
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBNbRdO5g8TiEj2PwwiJQZD6m01bl8tN71KE6Q4koDbtbdmyQ7WrmLgZ23vodfbzKaILnxLMN02znwKNqIjD33RB6Qm9r1g_a2Rej5V28v2DDSc1EAMDSfpiRdEVE2MTX55C0-w8Ua9DJJDBA88CxJO2yZRPcPynxsiRzMcdd5p9d3OsfsihPrmvxpr71FMxW9y0U6gnm7vDASL9lqZpZTqGID0Yz6YaxXewqasZu4MzQ" alt="" className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" style={{maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)"} as React.CSSProperties} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#251814] via-transparent to-transparent opacity-90" />
                </div>
                <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-primary/20 pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-xl px-4 py-2.5 min-w-[76px] shadow-xs">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary/90">
                        {"AGUSTUS"}
                      </span>
                      <span className="font-display-xl-mobile text-display-xl-mobile leading-none font-extrabold my-0.5 text-white">
                        {"08"}
                      </span>
                      <span className="font-label-sm text-label-sm tracking-widest text-on-primary/90 font-medium">
                        {"2026"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span className="px-3 py-1 rounded-full bg-surface-container-highest/20 text-tertiary-fixed font-label-sm text-label-sm font-semibold tracking-wide border border-white/10">
                        {" Vokasi SMK "}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm font-bold tracking-wider uppercase flex items-center gap-1 shadow-xs">
                        <span className="material-symbols-outlined text-[14px]">
                          {"check_circle"}
                        </span>
                        {" Terlaksana "}
                      </span>
                    </div>
                  </div>
                  <h3 className="event-title font-headline-sm text-headline-sm text-white group-hover:text-primary-fixed transition-colors leading-snug">
                    {" Kunjungan industri ke SMK 17 Agustus 1945 Surabaya "}
                  </h3>
                  <p className="font-body-md text-body-md text-outline-variant mt-3 leading-relaxed">
                    {" Kunjungan dan diskusi kerja sama dengan pihak sekolah terkait program magang siswa. "}
                  </p>
                </div>
                <div className="relative z-10 pt-6 mt-6 flex items-center justify-between gap-3 text-body-sm font-body-sm text-outline-variant border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/90">
                    <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                      {"location_on"}
                    </span>
                    <span className="font-medium truncate">
                      {"SMK 17 Agustus 1945 Surabaya"}
                    </span>
                  </div>
                  <button className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-fixed hover:text-white transition-colors group-hover:translate-x-1 duration-200" type="button">
                    <span>
                      {"Lihat Dokumentasi"}
                    </span>
                    <span className="material-symbols-outlined text-[16px]">
                      {"arrow_forward"}
                    </span>
                  </button>
                </div>
              </article>
              <article className="event-card group relative rounded-2xl p-6 sm:p-7 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden flex flex-col justify-between border border-[#53433e]/30" data-category="kampus" style={{background: "linear-gradient(135deg, rgb(43, 29, 24) 0%, rgb(58, 39, 32) 50%, rgb(37, 24, 20) 100%)"} as React.CSSProperties}>
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDRGGwVcR0l8qEZ63UfjQDR-lzu8K_Die1ibRZQhz8S5dTHyaTiHD1QCRZpnPnzxj1erIG_ajwzDVmS1q2-QoafuL9TkdJMpM-iImNQQT7ullnF3dV4ce7IJOobAU8nHMcV11YZpySY2V__l_TG8ztdtg6vqjm8hCIWT6E76orTzhV2-VAJ_2UjGemd4uUlZGFHv9Crh5NzUD9EBqvgYRzDpJmupENYO38g-IHjaRVr" alt="" className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" style={{maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)"} as React.CSSProperties} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#251814] via-transparent to-transparent opacity-90" />
                </div>
                <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-tertiary-container/20 pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-xl px-4 py-2.5 min-w-[76px] shadow-xs">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary/90">
                        {"MARET"}
                      </span>
                      <span className="font-display-xl-mobile text-display-xl-mobile leading-none font-extrabold my-0.5 text-white">
                        {"19"}
                      </span>
                      <span className="font-label-sm text-label-sm tracking-widest text-on-primary/90 font-medium">
                        {"2026"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span className="px-3 py-1 rounded-full bg-surface-container-highest/20 text-tertiary-fixed font-label-sm text-label-sm font-semibold tracking-wide border border-white/10">
                        {" Universitas & Kampus "}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm font-bold tracking-wider uppercase flex items-center gap-1 shadow-xs">
                        <span className="material-symbols-outlined text-[14px]">
                          {"check_circle"}
                        </span>
                        {" Terlaksana "}
                      </span>
                    </div>
                  </div>
                  <h3 className="event-title font-headline-sm text-headline-sm text-white group-hover:text-primary-fixed transition-colors leading-snug">
                    {" Kunjungan ke Program Studi Sistem dan Teknologi Informasi Universitas 17 Agustus 1945 Surabaya "}
                  </h3>
                  <p className="font-body-md text-body-md text-outline-variant mt-3 leading-relaxed">
                    {" Silaturahmi dan penjajakan kerja sama magang dengan pihak program studi. "}
                  </p>
                </div>
                <div className="relative z-10 pt-6 mt-6 flex items-center justify-between gap-3 text-body-sm font-body-sm text-outline-variant border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/90">
                    <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                      {"apartment"}
                    </span>
                    <span className="font-medium truncate">
                      {"Untag Surabaya (STI)"}
                    </span>
                  </div>
                  <button className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-fixed hover:text-white transition-colors group-hover:translate-x-1 duration-200" type="button">
                    <span>
                      {"Lihat Dokumentasi"}
                    </span>
                    <span className="material-symbols-outlined text-[16px]">
                      {"arrow_forward"}
                    </span>
                  </button>
                </div>
              </article>
              <article className="event-card group relative rounded-2xl p-6 sm:p-7 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden flex flex-col justify-between border border-[#53433e]/30" data-category="kampus" style={{background: "linear-gradient(135deg, rgb(43, 29, 24) 0%, rgb(58, 39, 32) 50%, rgb(37, 24, 20) 100%)"} as React.CSSProperties}>
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrCOl5jYl9QyAhIo06UQOyi2L25tZZL1Gw8vq0gM-zfiThwBOcnjTiUPEsGrMFHHwYytcpi0c8LHIcfjfCLGiP0a4JKA_JWXdyfNS9xW3ps6jB0NYTE7OKb-omENAXF_hI6rk4Hu0y5qCCrb6_iEXvUmLHFQK8ewfv5OJERvYs8bTUsq_NtVntpHkmLCUEBqdg6Fs8a9qaYCZDje2VKI41-CF3B9kTJzE8Gp8iQsW3CM" alt="" className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" style={{maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)"} as React.CSSProperties} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#251814] via-transparent to-transparent opacity-90" />
                </div>
                <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-primary/20 pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-xl px-4 py-2.5 min-w-[76px] shadow-xs">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary/90">
                        {"FEBRUARI"}
                      </span>
                      <span className="font-display-xl-mobile text-display-xl-mobile leading-none font-extrabold my-0.5 text-white">
                        {"05"}
                      </span>
                      <span className="font-label-sm text-label-sm tracking-widest text-on-primary/90 font-medium">
                        {"2026"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span className="px-3 py-1 rounded-full bg-surface-container-highest/20 text-tertiary-fixed font-label-sm text-label-sm font-semibold tracking-wide border border-white/10">
                        {" Universitas & Kampus "}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm font-bold tracking-wider uppercase flex items-center gap-1 shadow-xs">
                        <span className="material-symbols-outlined text-[14px]">
                          {"check_circle"}
                        </span>
                        {" Terlaksana "}
                      </span>
                    </div>
                  </div>
                  <h3 className="event-title font-headline-sm text-headline-sm text-white group-hover:text-primary-fixed transition-colors leading-snug">
                    {" Kunjungan ke Universitas Muhammadiyah Surabaya "}
                  </h3>
                  <p className="font-body-md text-body-md text-outline-variant mt-3 leading-relaxed">
                    {" Silaturahmi dan diskusi peluang kerja sama program magang bagi mahasiswa Universitas Muhammadiyah Surabaya. "}
                  </p>
                </div>
                <div className="relative z-10 pt-6 mt-6 flex items-center justify-between gap-3 text-body-sm font-body-sm text-outline-variant border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/90">
                    <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                      {"account_balance"}
                    </span>
                    <span className="font-medium truncate">
                      {"UM Surabaya"}
                    </span>
                  </div>
                  <button className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-fixed hover:text-white transition-colors group-hover:translate-x-1 duration-200" type="button">
                    <span>
                      {"Lihat Dokumentasi"}
                    </span>
                    <span className="material-symbols-outlined text-[16px]">
                      {"arrow_forward"}
                    </span>
                  </button>
                </div>
              </article>
              <article className="event-card group relative rounded-2xl p-6 sm:p-7 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden flex flex-col justify-between border border-[#53433e]/30" data-category="vokasi" style={{background: "linear-gradient(135deg, rgb(43, 29, 24) 0%, rgb(58, 39, 32) 50%, rgb(37, 24, 20) 100%)"} as React.CSSProperties}>
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCoDdMm4Hm7Z-RI9BwvsejF0Na_stqkpbw-bx5m9eZWppJcE5jgtAW_jt4PBEqvIQ3jcbjWucwsfCkztVXemH0q-2V4kgUnc8zWKusATL84QNYPROydeAOlW5uGNqSMXGGYzQgQi2TK-qA7GkK6Fb2kUUF01k0m4JV9qeDgFPn8EkLSHt33iVOnie1U2C_S2bHFCj2W3jW68q18tzMmfBDzd-p9YYuoSQHVss7VEel8Q" alt="" className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" style={{maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)"} as React.CSSProperties} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#251814] via-transparent to-transparent opacity-90" />
                </div>
                <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-primary/20 pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-xl px-4 py-2.5 min-w-[76px] shadow-xs">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary/90">
                        {"JANUARI"}
                      </span>
                      <span className="font-display-xl-mobile text-display-xl-mobile leading-none font-extrabold my-0.5 text-white">
                        {"20"}
                      </span>
                      <span className="font-label-sm text-label-sm tracking-widest text-on-primary/90 font-medium">
                        {"2024"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span className="px-3 py-1 rounded-full bg-surface-container-highest/20 text-tertiary-fixed font-label-sm text-label-sm font-semibold tracking-wide border border-white/10">
                        {" Vokasi SMK "}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold tracking-wider uppercase flex items-center gap-1 shadow-xs">
                        <span className="material-symbols-outlined text-[14px]">
                          {"handshake"}
                        </span>
                        {" Kemitraan Aktif "}
                      </span>
                    </div>
                  </div>
                  <h3 className="event-title font-headline-sm text-headline-sm text-white group-hover:text-primary-fixed transition-colors leading-snug">
                    {" Kolaborasi program magang bersama SMK Unitomo Surabaya "}
                  </h3>
                  <p className="font-body-md text-body-md text-outline-variant mt-3 leading-relaxed">
                    {" Membuka jalan kolaborasi dengan SMK Unitomo Surabaya, menghadirkan lebih banyak kesempatan magang berkualitas bagi mahasiswa untuk siap terjun ke dunia kerja. "}
                  </p>
                </div>
                <div className="relative z-10 pt-6 mt-6 flex items-center justify-between gap-3 text-body-sm font-body-sm text-outline-variant border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/90">
                    <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                      {"location_on"}
                    </span>
                    <span className="font-medium truncate">
                      {"SMK Unitomo Surabaya"}
                    </span>
                  </div>
                  <button className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-fixed hover:text-white transition-colors group-hover:translate-x-1 duration-200" type="button">
                    <span>
                      {"Lihat Dokumentasi"}
                    </span>
                    <span className="material-symbols-outlined text-[16px]">
                      {"arrow_forward"}
                    </span>
                  </button>
                </div>
              </article>
              <article className="event-card group relative rounded-2xl p-6 sm:p-7 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden flex flex-col justify-between border border-[#53433e]/30" data-category="kampus" style={{background: "linear-gradient(135deg, rgb(43, 29, 24) 0%, rgb(58, 39, 32) 50%, rgb(37, 24, 20) 100%)"} as React.CSSProperties}>
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBNbRdO5g8TiEj2PwwiJQZD6m01bl8tN71KE6Q4koDbtbdmyQ7WrmLgZ23vodfbzKaILnxLMN02znwKNqIjD33RB6Qm9r1g_a2Rej5V28v2DDSc1EAMDSfpiRdEVE2MTX55C0-w8Ua9DJJDBA88CxJO2yZRPcPynxsiRzMcdd5p9d3OsfsihPrmvxpr71FMxW9y0U6gnm7vDASL9lqZpZTqGID0Yz6YaxXewqasZu4MzQ" alt="" className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" style={{maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)"} as React.CSSProperties} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#251814] via-transparent to-transparent opacity-90" />
                </div>
                <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-tertiary-fixed/20 pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-xl px-4 py-2.5 min-w-[76px] shadow-xs">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary/90">
                        {"SEPTEMBER"}
                      </span>
                      <span className="font-display-xl-mobile text-display-xl-mobile leading-none font-extrabold my-0.5 text-white">
                        {"10"}
                      </span>
                      <span className="font-label-sm text-label-sm tracking-widest text-on-primary/90 font-medium">
                        {"2024"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span className="px-3 py-1 rounded-full bg-surface-container-highest/20 text-tertiary-fixed font-label-sm text-label-sm font-semibold tracking-wide border border-white/10">
                        {" Universitas & Kampus "}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-bold tracking-wider uppercase flex items-center gap-1 shadow-xs">
                        <span className="material-symbols-outlined text-[14px]">
                          {"verified"}
                        </span>
                        {" Mitra Industri "}
                      </span>
                    </div>
                  </div>
                  <h3 className="event-title font-headline-sm text-headline-sm text-white group-hover:text-primary-fixed transition-colors leading-snug">
                    {" Kemitraan magang bersama STIE YAPAN "}
                  </h3>
                  <p className="font-body-md text-body-md text-outline-variant mt-3 leading-relaxed">
                    {" Menjalin kemitraan dengan Sekolah Tinggi Ilmu Ekonomi YAPAN, membuka lebih banyak kesempatan magang bagi mahasiswa untuk mengasah kesiapan kerja di dunia industri. "}
                  </p>
                </div>
                <div className="relative z-10 pt-6 mt-6 flex items-center justify-between gap-3 text-body-sm font-body-sm text-outline-variant border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/90">
                    <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                      {"account_balance"}
                    </span>
                    <span className="font-medium truncate">
                      {"STIE YAPAN Surabaya"}
                    </span>
                  </div>
                  <button className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-fixed hover:text-white transition-colors group-hover:translate-x-1 duration-200" type="button">
                    <span>
                      {"Lihat Dokumentasi"}
                    </span>
                    <span className="material-symbols-outlined text-[16px]">
                      {"arrow_forward"}
                    </span>
                  </button>
                </div>
              </article>
              <article className="event-card group relative rounded-2xl p-6 sm:p-7 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden flex flex-col justify-between border border-[#53433e]/30" data-category="kampus" style={{background: "linear-gradient(135deg, rgb(43, 29, 24) 0%, rgb(58, 39, 32) 50%, rgb(37, 24, 20) 100%)"} as React.CSSProperties}>
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDRGGwVcR0l8qEZ63UfjQDR-lzu8K_Die1ibRZQhz8S5dTHyaTiHD1QCRZpnPnzxj1erIG_ajwzDVmS1q2-QoafuL9TkdJMpM-iImNQQT7ullnF3dV4ce7IJOobAU8nHMcV11YZpySY2V__l_TG8ztdtg6vqjm8hCIWT6E76orTzhV2-VAJ_2UjGemd4uUlZGFHv9Crh5NzUD9EBqvgYRzDpJmupENYO38g-IHjaRVr" alt="" className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" style={{maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)"} as React.CSSProperties} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#251814] via-transparent to-transparent opacity-90" />
                </div>
                <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-secondary-fixed/20 pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-xl px-4 py-2.5 min-w-[76px] shadow-xs">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary/90">
                        {"OKTOBER"}
                      </span>
                      <span className="font-display-xl-mobile text-display-xl-mobile leading-none font-extrabold my-0.5 text-white">
                        {"01"}
                      </span>
                      <span className="font-label-sm text-label-sm tracking-widest text-on-primary/90 font-medium">
                        {"2023"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span className="px-3 py-1 rounded-full bg-surface-container-highest/20 text-tertiary-fixed font-label-sm text-label-sm font-semibold tracking-wide border border-white/10">
                        {" Universitas & Kampus "}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-secondary-fixed-dim text-on-secondary-fixed-variant font-label-sm text-label-sm font-bold tracking-wider uppercase flex items-center gap-1 shadow-xs">
                        <span className="material-symbols-outlined text-[14px]">
                          {"policy"}
                        </span>
                        {" Kemitraan Strategis "}
                      </span>
                    </div>
                  </div>
                  <h3 className="event-title font-headline-sm text-headline-sm text-white group-hover:text-primary-fixed transition-colors leading-snug">
                    {" Kolaborasi bersama Fakultas Hukum Untag Surabaya "}
                  </h3>
                  <p className="font-body-md text-body-md text-outline-variant mt-3 leading-relaxed">
                    {" Diskusi formal bersama pimpinan Fakultas Hukum Universitas 17 Agustus 1945 Surabaya terkait rencana kerja sama magang bagi mahasiswa hukum. "}
                  </p>
                </div>
                <div className="relative z-10 pt-6 mt-6 flex items-center justify-between gap-3 text-body-sm font-body-sm text-outline-variant border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/90">
                    <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                      {"gavel"}
                    </span>
                    <span className="font-medium truncate">
                      {"FH Untag Surabaya"}
                    </span>
                  </div>
                  <button className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-fixed hover:text-white transition-colors group-hover:translate-x-1 duration-200" type="button">
                    <span>
                      {"Lihat Dokumentasi"}
                    </span>
                    <span className="material-symbols-outlined text-[16px]">
                      {"arrow_forward"}
                    </span>
                  </button>
                </div>
              </article>
              <article className="event-card group relative rounded-2xl p-6 sm:p-7 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden flex flex-col justify-between border border-[#53433e]/30" data-category="sertifikasi" style={{background: "linear-gradient(135deg, rgb(43, 29, 24) 0%, rgb(58, 39, 32) 50%, rgb(37, 24, 20) 100%)"} as React.CSSProperties}>
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrCOl5jYl9QyAhIo06UQOyi2L25tZZL1Gw8vq0gM-zfiThwBOcnjTiUPEsGrMFHHwYytcpi0c8LHIcfjfCLGiP0a4JKA_JWXdyfNS9xW3ps6jB0NYTE7OKb-omENAXF_hI6rk4Hu0y5qCCrb6_iEXvUmLHFQK8ewfv5OJERvYs8bTUsq_NtVntpHkmLCUEBqdg6Fs8a9qaYCZDje2VKI41-CF3B9kTJzE8Gp8iQsW3CM" alt="" className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" style={{maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)"} as React.CSSProperties} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#251814] via-transparent to-transparent opacity-90" />
                </div>
                <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-primary/20 pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-xl px-4 py-2.5 min-w-[76px] shadow-xs">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary/90">
                        {"JANUARI"}
                      </span>
                      <span className="font-display-xl-mobile text-display-xl-mobile leading-none font-extrabold my-0.5 text-white">
                        {"15"}
                      </span>
                      <span className="font-label-sm text-label-sm tracking-widest text-on-primary/90 font-medium">
                        {"2026"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span className="px-3 py-1 rounded-full bg-surface-container-highest/20 text-tertiary-fixed font-label-sm text-label-sm font-semibold tracking-wide border border-white/10">
                        {" Pelatihan & Sertifikasi "}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm font-bold tracking-wider uppercase flex items-center gap-1 shadow-xs">
                        <span className="material-symbols-outlined text-[14px]">
                          {"workspace_premium"}
                        </span>
                        {" Sertifikasi Selesai "}
                      </span>
                    </div>
                  </div>
                  <h3 className="event-title font-headline-sm text-headline-sm text-white group-hover:text-primary-fixed transition-colors leading-snug">
                    {" Pelatihan dan penyerahan sertifikat bersama Unitomo "}
                  </h3>
                  <p className="font-body-md text-body-md text-outline-variant mt-3 leading-relaxed">
                    {" Rangkaian pelatihan magang bersama Universitas Dr. Soetomo (Unitomo), diakhiri dengan penyerahan sertifikat. "}
                  </p>
                </div>
                <div className="relative z-10 pt-6 mt-6 flex items-center justify-between gap-3 text-body-sm font-body-sm text-outline-variant border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/90">
                    <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                      {"school"}
                    </span>
                    <span className="font-medium truncate">
                      {"Universitas Dr. Soetomo"}
                    </span>
                  </div>
                  <button className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-fixed hover:text-white transition-colors group-hover:translate-x-1 duration-200" type="button">
                    <span>
                      {"Lihat Dokumentasi"}
                    </span>
                    <span className="material-symbols-outlined text-[16px]">
                      {"arrow_forward"}
                    </span>
                  </button>
                </div>
              </article>
              <article className="event-card group relative rounded-2xl p-6 sm:p-7 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden flex flex-col justify-between border border-[#53433e]/30" data-category="kampus" style={{background: "linear-gradient(135deg, rgb(43, 29, 24) 0%, rgb(58, 39, 32) 50%, rgb(37, 24, 20) 100%)"} as React.CSSProperties}>
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDCoDdMm4Hm7Z-RI9BwvsejF0Na_stqkpbw-bx5m9eZWppJcE5jgtAW_jt4PBEqvIQ3jcbjWucwsfCkztVXemH0q-2V4kgUnc8zWKusATL84QNYPROydeAOlW5uGNqSMXGGYzQgQi2TK-qA7GkK6Fb2kUUF01k0m4JV9qeDgFPn8EkLSHt33iVOnie1U2C_S2bHFCj2W3jW68q18tzMmfBDzd-p9YYuoSQHVss7VEel8Q" alt="" className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" style={{maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 75%, transparent 100%)"} as React.CSSProperties} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#251814] via-transparent to-transparent opacity-90" />
                </div>
                <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-primary/20 pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-xl px-4 py-2.5 min-w-[76px] shadow-xs">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-primary/90">
                        {"JULI"}
                      </span>
                      <span className="font-display-xl-mobile text-display-xl-mobile leading-none font-extrabold my-0.5 text-white">
                        {"05"}
                      </span>
                      <span className="font-label-sm text-label-sm tracking-widest text-on-primary/90 font-medium">
                        {"2026"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <span className="px-3 py-1 rounded-full bg-surface-container-highest/20 text-tertiary-fixed font-label-sm text-label-sm font-semibold tracking-wide border border-white/10">
                        {" Universitas & Kampus "}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm font-bold tracking-wider uppercase flex items-center gap-1 shadow-xs">
                        <span className="material-symbols-outlined text-[14px]">
                          {"check_circle"}
                        </span>
                        {" Terlaksana "}
                      </span>
                    </div>
                  </div>
                  <h3 className="event-title font-headline-sm text-headline-sm text-white group-hover:text-primary-fixed transition-colors leading-snug">
                    {" Memperkuat kemitraan dengan FEB Universitas Airlangga "}
                  </h3>
                  <p className="font-body-md text-body-md text-outline-variant mt-3 leading-relaxed">
                    {" Pertemuan resmi dengan Fakultas Ekonomi dan Bisnis Universitas Airlangga Surabaya dalam rangka penjajakan kerja sama penyelenggaraan program magang bagi mahasiswa. "}
                  </p>
                </div>
                <div className="relative z-10 pt-6 mt-6 flex items-center justify-between gap-3 text-body-sm font-body-sm text-outline-variant border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/90">
                    <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                      {"account_balance"}
                    </span>
                    <span className="font-medium truncate">
                      {"FEB Universitas Airlangga"}
                    </span>
                  </div>
                  <button className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-fixed hover:text-white transition-colors group-hover:translate-x-1 duration-200" type="button">
                    <span>
                      {"Lihat Dokumentasi"}
                    </span>
                    <span className="material-symbols-outlined text-[16px]">
                      {"arrow_forward"}
                    </span>
                  </button>
                </div>
              </article>
            </div>
            <div className="hidden flex-col items-center justify-center text-center py-16 px-4 bg-surface-container-low rounded-2xl mt-4" id="noEventsState">
              <span className="material-symbols-outlined text-outline text-[48px] mb-2">
                {"event_busy"}
              </span>
              <h4 className="font-title-md text-title-md text-on-surface">
                {"Tidak Ditemukan Agenda yang Cocok"}
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-1">
                {" Coba gunakan kata kunci pencarian yang lain atau alihkan filter kategori acara. "}
              </p>
              <button className="mt-4 px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-primary-container transition-colors shadow-xs" id="resetSearchBtn" type="button">
                {" Tampilkan Semua Agenda "}
              </button>
            </div>
          </section>
          <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin py-12 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                  {"Galeri Dokumentasi Lapangan"}
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">
                  {"Atmosfer Sinergi & Diskusi Kemitraan"}
                </h2>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                {" Momen hangat pertukaran wawasan pasar komoditas berjangka, penandatanganan sinergi, dan pembekalan karir bersama civitas akademika di Surabaya. "}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-space-md">
              <div className="md:col-span-7 group relative rounded-2xl overflow-hidden shadow-md bg-surface-container-high h-80 md:h-[420px]">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" style={{filter: "brightness(1.12) contrast(1.06)"} as React.CSSProperties} data-alt="Indonesian university students and academic lecturers in modern formal attire having a collaborative workshop session around a wooden table in Equityworld Futures office lounge Surabaya, warm terracotta interior accents, daylight streaming through floor-to-ceiling windows, authentic discussion atmosphere, high-end editorial candid style" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2qOZHjLwWYORAVEj3CC0JZBrTO1l3anhA95E1N4pPdx2tTGOmJvkxvqPBFI3APqWLnV9DbxdFhTZl_ZIykGyPbQ8mkeBNJY3usCOVs3LrDpGkUtBAEKKw9RgqrOxUYLcCu17d9WLYsuX7upI0h5v3KIATDVAAnod5DwCz92zraHG82sg3Bp_bhS4UV_gjEJURKpDqz86XWFHFyaOdgcxjE1s2TcFffNYtEmqagyYC" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-6">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed drop-shadow-xs font-bold">
                    {"Kunjungan Akademik FEB UNAIR"}
                  </span>
                  <p className="font-title-md text-title-md text-white font-semibold mt-1 drop-shadow-md leading-snug">
                    {"Diskusi Kurikulum Analisis Pasar Modal & Perdagangan Berjangka Komoditi"}
                  </p>
                </div>
              </div>
              <div className="md:col-span-5 flex flex-col gap-space-md">
                <div className="group relative rounded-2xl overflow-hidden shadow-md bg-surface-container-high h-48 md:h-[200px]">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" style={{filter: "brightness(1.12) contrast(1.06)"} as React.CSSProperties} data-alt="Young female vocational intern wearing hijab smiling warmly as she reviews financial analytics dashboard on a laptop with her industry mentor in a cozy modern creative coworking atelier in Surabaya, warm ambient lighting and potted indoor plants" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNU4qIn_2o5PeRpJ_HQk5h3TVFRePGGHg59BoPtQYB__PpETt9qU8xQexjdvo5iuY_aNt17zWSRmW8m5D1eVISacqSTZMe2NpHYPDhRiS2ngiDeeEI0Z2-IjCUNRizUO05th7ogPiOHCYSVZ2ULrO3izUBfHRZrp10-HCGuE0J8cB1zcbn99-eKnpM-DEiWLoMH2UhwXpZZ5JKZ4y9AnAMdjbNIrs1Ti40cJAvSAgi" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-5">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed drop-shadow-xs font-bold">
                      {"SMK Unitomo & SMK 17 Agustus"}
                    </span>
                    <p className="font-label-md text-label-md text-white font-semibold mt-0.5 drop-shadow-md leading-snug">
                      {"Mentoring Praktik Eksekusi Analisa Pasar"}
                    </p>
                  </div>
                </div>
                <div className="group relative rounded-2xl overflow-hidden shadow-md bg-surface-container-high h-48 md:h-[204px]">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" style={{filter: "brightness(1.12) contrast(1.06)"} as React.CSSProperties} data-alt="Ceremonial handover of internship graduation certificates between PT Equityworld Futures executive team and university students holding leather certificates, warm celebratory ambiance, modern corporate reception hall in Trillium Surabaya" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcvgY5apalqe2WVealfidKamnEaYiOe_Or8ofLCGcjbu-awK7Nzf85vh20naIvAFZZdukwozq9ptGIOCEeh05odHsm4mL66Z3s_o6eW2G2Jyv8vIicdvbOMH3Ypg6fsvB7MC-ZsALR5WRM7xOOhy9_lwNQYy11aAFEAxc_JlIsfDtErpzpVb65ycb-n-EAszh641uqxczftK-Q8Prz0E6OpNIYBeDU7fX9T_7TOWJq" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-5">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary-fixed drop-shadow-xs font-bold">
                      {"Universitas Dr. Soetomo"}
                    </span>
                    <p className="font-label-md text-label-md text-white font-semibold mt-0.5 drop-shadow-md leading-snug">
                      {"Penyerahan Sertifikat Kompetensi Industri"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin py-8">
            <div className="rounded-3xl bg-surface-container-high/70 backdrop-blur-md p-8 md:p-12 shadow-xs relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-10">
                <div>
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">
                    {"Tolok Ukur Keberlanjutan"}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">
                    {"Dampak Nyata Kolaborasi Pendidikan"}
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  {" Komitmen PT Equityworld Futures melahirkan sumber daya manusia unggul yang siap kerja, beretika bisnis tinggi, dan terlisensi resmi pasar komoditas. "}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[22px]">
                        {"corporate_fare"}
                      </span>
                    </span>
                    <svg className="w-12 h-6 text-primary" fill="none" viewBox="0 0 48 24">
                      <path d="M2 20 L14 14 L26 17 L38 6 L46 4" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
                    </svg>
                  </div>
                  <div className="mt-6">
                    <div className="font-display-xl text-display-xl text-on-surface leading-none font-extrabold tracking-tight">
                      {"45+"}
                    </div>
                    <div className="font-title-md text-title-md text-on-surface mt-2 font-semibold">
                      {"Mitra Pendidikan"}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {"Perguruan tinggi negeri, swasta & sekolah vokasi terintegrasi."}
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[22px]">
                        {"groups"}
                      </span>
                    </span>
                    <svg className="w-12 h-6 text-secondary" fill="none" viewBox="0 0 48 24">
                      <path d="M2 22 C12 18 20 8 32 10 C38 11 42 4 46 2" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
                    </svg>
                  </div>
                  <div className="mt-6">
                    <div className="font-display-xl text-display-xl text-on-surface leading-none font-extrabold tracking-tight">
                      {"1,200+"}
                    </div>
                    <div className="font-title-md text-title-md text-on-surface mt-2 font-semibold">
                      {"Talenta Terlatih"}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {"Mahasiswa & siswa vokasi menyelesaikan residency program."}
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-tertiary-container/15 text-tertiary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[22px]">
                        {"verified_user"}
                      </span>
                    </span>
                    <svg className="w-8 h-8 -rotate-90 text-tertiary" viewBox="0 0 36 36">
                      <path className="text-surface-container" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                      <path className="text-tertiary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="100, 100" strokeLinecap="round" strokeWidth="4" />
                    </svg>
                  </div>
                  <div className="mt-6">
                    <div className="font-display-xl text-display-xl text-on-surface leading-none font-extrabold tracking-tight">
                      {"100%"}
                    </div>
                    <div className="font-title-md text-title-md text-on-surface mt-2 font-semibold">
                      {"Konversi SKS & Sertifikasi"}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {"Sertifikat resmi industri bersanding kurikulum standar BAPPEBTI."}
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[22px]">
                        {"trending_up"}
                      </span>
                    </span>
                    <svg className="w-8 h-8 -rotate-90 text-primary" viewBox="0 0 36 36">
                      <path className="text-surface-container" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                      <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="94, 100" strokeLinecap="round" strokeWidth="4" />
                    </svg>
                  </div>
                  <div className="mt-6">
                    <div className="font-display-xl text-display-xl text-on-surface leading-none font-extrabold tracking-tight">
                      {"94%"}
                    </div>
                    <div className="font-title-md text-title-md text-on-surface mt-2 font-semibold">
                      {"Tingkat Penyerapan"}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {"Alumni magang direkrut sebagai profesional pasar komoditas."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin pt-10 pb-16 w-full">
            <div className="relative rounded-3xl bg-gradient-to-br from-primary via-primary-container to-tertiary-container text-on-primary p-8 sm:p-12 md:p-16 shadow-xl overflow-hidden">
              <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
              <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-black/15 blur-2xl pointer-events-none" />
              <div className="relative z-10 max-w-3xl flex flex-col items-start">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-on-primary font-label-sm text-label-sm uppercase tracking-wider backdrop-blur-md mb-4">
                  <span className="material-symbols-outlined text-[14px]">
                    {"school"}
                  </span>
                  {" Kolaborasi Institusi Terbuka "}
                </span>
                <h2 className="font-headline-lg text-headline-lg font-bold leading-tight tracking-tight text-white">
                  {" Ingin Mengajukan Kunjungan Industri atau Kemitraan Magang Kampus? "}
                </h2>
                <p className="font-body-lg text-body-lg text-white/90 mt-4 leading-relaxed font-normal">
                  {" Kami menyambut baik inisiatif kolaborasi kurikulum, magang bersertifikat, dan kunjungan edukasi industri bersama PT Equityworld Futures Surabaya. "}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-surface-container-lowest text-primary font-label-md text-label-md font-bold shadow-md hover:bg-surface-bright transition-all transform hover:-translate-y-0.5" type="button">
                    <span className="material-symbols-outlined text-[20px]">
                      {"assignment"}
                    </span>
                    <span>
                      {"Ajukan Kerja Sama Kampus"}
                    </span>
                  </button>
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-transparent border-2 border-white/60 text-white font-label-md text-label-md font-semibold hover:bg-white/10 transition-all" type="button">
                    <span className="material-symbols-outlined text-[20px]">
                      {"call"}
                    </span>
                    <span>
                      {"Hubungi Tim Hubungan Institusi"}
                    </span>
                  </button>
                </div>
                <div className="mt-6 flex items-center gap-6 text-white/75 font-body-sm text-body-sm">
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">
                      {"verified"}
                    </span>
                    {" Legal BAPPEBTI"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">
                      {"domain"}
                    </span>
                    {" Kantor Trillium Surabaya"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">
                      {"timer"}
                    </span>
                    {" Respon Proposal ≤ 2x24 Jam"}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
