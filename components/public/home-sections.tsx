/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
export default function HomeSections() {
  return (
    <div className="gm text-on-surface font-body-md text-body-md">
      <div className="flex flex-col w-full overflow-hidden">
        <section className="relative w-full pt-10 pb-24 lg:pt-16 lg:pb-32 px-6 lg:px-12 max-w-7xl mx-auto overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
            <svg className="w-full h-full min-w-[1100px] preserve-3d" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 820" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="heroWaveGradientTerracotta" x1="0%" x2="100%" y1="100%" y2="0%">
                  <stop offset="0%" stopColor="#A85F46" stopOpacity="0.75" />
                  <stop offset="35%" stopColor="#E5C370" stopOpacity="0.8" />
                  <stop offset="70%" stopColor="#8A4730" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#57633D" stopOpacity="0.7" />
                </linearGradient>
                <linearGradient id="heroWaveGradientOlive" x1="0%" x2="100%" y1="30%" y2="70%">
                  <stop offset="0%" stopColor="#57633D" stopOpacity="0.7" />
                  <stop offset="45%" stopColor="#9DA47B" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#E5C370" stopOpacity="0.75" />
                </linearGradient>
                <linearGradient id="heroWaveGradientGold" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#E5C370" stopOpacity="0.7" />
                  <stop offset="50%" stopColor="#C8764A" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#8A4730" stopOpacity="0.7" />
                </linearGradient>
                <linearGradient id="heroAreaFillTerracotta" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#A85F46" stopOpacity="0.18" />
                  <stop offset="60%" stopColor="#E5C370" stopOpacity="0.07" />
                  <stop offset="100%" stopColor="#fff8f4" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="heroAreaFillSecondary" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#57633D" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#fff8f4" stopOpacity="0" />
                </linearGradient>
                <filter height="160%" id="heroTradingGlow" width="160%" x="-30%" y="-30%">
                  <feGaussianBlur result="blur" stdDeviation="6" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter height="180%" id="nodeGlowFilter" width="180%" x="-40%" y="-40%">
                  <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="5" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path d="M-80 580 C 180 660, 360 410, 680 490 C 960 560, 1140 290, 1520 320 L 1520 820 L -80 820 Z" fill="url(#heroAreaFillTerracotta)" />
              <path d="M-60 430 C 220 270, 480 540, 820 340 C 1110 170, 1290 420, 1560 210 L 1560 820 L -60 820 Z" fill="url(#heroAreaFillSecondary)" />
              <path className="animate-wave-flow animate-wave-drift-1" d="M-100 590 C 160 670, 350 400, 690 490 C 970 570, 1150 280, 1540 310" filter="url(#heroTradingGlow)" opacity="0.75" stroke="url(#heroWaveGradientTerracotta)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6.5" />
              <path className="animate-wave-flow-reverse animate-wave-drift-2" d="M-80 430 C 210 260, 480 550, 830 340 C 1100 160, 1290 420, 1560 210" filter="url(#heroTradingGlow)" opacity="0.65" stroke="url(#heroWaveGradientOlive)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
              <path className="animate-wave-flow" d="M-120 280 C 150 140, 390 360, 640 210 C 890 60, 1120 290, 1370 120 C 1480 50, 1560 110, 1620 90" opacity="0.55" stroke="url(#heroWaveGradientGold)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
              <g id="hero-trading-wave-nodes">
                <defs>
                  <path id="flowWavePathPrimary" d="M-100 590 C 160 670, 350 400, 690 490 C 970 570, 1150 280, 1540 310" />
                  <path id="flowWavePathSecondary" d="M-80 430 C 210 260, 480 550, 830 340 C 1100 160, 1290 420, 1560 210" />
                  <path id="flowWavePathGold" d="M-120 280 C 150 140, 390 360, 640 210 C 890 60, 1120 290, 1370 120 C 1480 50, 1560 110, 1620 90" />
                </defs>
                <g>
                  <circle r="8" fill="#E5C370" stroke="#8A4730" strokeWidth="3" filter="url(#nodeGlowFilter)">
                    <animateMotion dur="18s" repeatCount="indefinite" rotate="auto">
                      <mpath href="#flowWavePathPrimary" />
                    </animateMotion>
                  </circle>
                </g>
                <g>
                  <circle r="9" fill="#FFF8F4" stroke="#A85F46" strokeWidth="3.5" filter="url(#nodeGlowFilter)">
                    <animateMotion dur="18s" begin="-6s" repeatCount="indefinite" rotate="auto">
                      <mpath href="#flowWavePathPrimary" />
                    </animateMotion>
                  </circle>
                </g>
                <g>
                  <circle r="7" fill="#FFDBD0" stroke="#8A4730" strokeWidth="2.5" filter="url(#nodeGlowFilter)">
                    <animateMotion dur="18s" begin="-12s" repeatCount="indefinite" rotate="auto">
                      <mpath href="#flowWavePathPrimary" />
                    </animateMotion>
                  </circle>
                </g>
                <g>
                  <circle r="8.5" fill="#D8E5B5" stroke="#57633D" strokeWidth="3" filter="url(#nodeGlowFilter)">
                    <animateMotion dur="22s" repeatCount="indefinite" rotate="auto">
                      <mpath href="#flowWavePathSecondary" />
                    </animateMotion>
                  </circle>
                </g>
                <g>
                  <circle r="7.5" fill="#FFF8F4" stroke="#57633D" strokeWidth="2.5" filter="url(#nodeGlowFilter)">
                    <animateMotion dur="22s" begin="-11s" repeatCount="indefinite" rotate="auto">
                      <mpath href="#flowWavePathSecondary" />
                    </animateMotion>
                  </circle>
                </g>
                <g>
                  <circle r="6.5" fill="#E5C370" stroke="#70570C" strokeWidth="2" filter="url(#nodeGlowFilter)">
                    <animateMotion dur="20s" begin="-4s" repeatCount="indefinite" rotate="auto">
                      <mpath href="#flowWavePathGold" />
                    </animateMotion>
                  </circle>
                </g>
              </g>
            </svg>
          </div>
          <div className="absolute -top-20 -right-16 w-[32rem] h-[32rem] rounded-full bg-gradient-to-br from-[#ffdbd0]/45 via-[#ffdf96]/30 to-transparent blur-3xl pointer-events-none -z-10 animate-pulse-glow" />
          <div className="absolute top-1/3 -left-24 w-96 h-96 rounded-full bg-gradient-to-tr from-[#dbe8b8]/35 via-[#e5c370]/25 to-transparent blur-3xl pointer-events-none -z-10 animate-float-slow" />
          <div className="absolute bottom-6 right-1/4 w-80 h-80 rounded-full bg-primary-container/10 blur-3xl pointer-events-none -z-10 animate-float-reverse" />
          <svg className="absolute inset-0 w-full h-full pointer-events-none -z-10 opacity-30 stroke-primary/20" fill="none" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
            <path d="M-100 650 C 250 550, 450 750, 700 500 C 950 250, 1050 150, 1300 100" strokeLinecap="round" strokeWidth="3.5" />
            <path d="M100 750 C 350 700, 600 450, 850 350 C 1050 270, 1150 150, 1250 -50" strokeLinecap="round" strokeWidth="3" />
            <circle cx="700" cy="500" fill="#a85f46" opacity="0.5" r="5" />
            <circle cx="850" cy="350" fill="#70570c" opacity="0.6" r="6" />
          </svg>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col items-start z-10">
              <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface mb-6 leading-tight">
                {" YOUR JOURNEY."}
                <br />
                {" YOUR "}
                <span className="bg-gradient-to-r from-primary-container via-[#c8764a] to-tertiary bg-clip-text text-transparent">
                  {"GROWTH"}
                </span>
                {"."}
                <br />
                {" YOUR FUTURE. "}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-9 leading-relaxed text-justify" style={{textAlign: "justify", textJustify: "inter-word", hyphens: "auto"} as React.CSSProperties}>
                {" Mulai perjalanan profesionalmu dengan menemukan kesempatan magang, serta peluang karier akseleratif untuk mengembangkan kemampuan dan jam terbang di lanskap finansial modern. "}
              </p>
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-14">
                <a className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-primary-container text-on-primary font-label-md text-label-md tracking-wider shadow-lg hover:shadow-xl hover:bg-primary transition-all duration-300 group hover:-translate-y-0.5" href="/program">
                  <span>
                    {"JELAJAHI PROGRAM MAGANG"}
                  </span>
                  <span className="material-symbols-outlined text-[20px] transition-transform duration-300 group-hover:translate-x-1">
                    {"arrow_forward"}
                  </span>
                </a>
                <a className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-surface-container text-secondary font-label-md text-label-md hover:bg-secondary-container hover:text-on-secondary-container transition-all duration-200 border border-outline-variant/30 hover:border-secondary/40 shadow-xs" href="/lowongan">
                  <span className="material-symbols-outlined text-[19px]">
                    {"work_outline"}
                  </span>
                  <span>
                    {"Lihat Lowongan Kerja"}
                  </span>
                </a>
              </div>
              <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border border-outline-variant/30 bg-surface-container-low/85 backdrop-blur-md p-6 rounded-2xl shadow-xs relative overflow-hidden group">
                <div className="absolute inset-x-0 -top-full h-full bg-gradient-to-b from-white/20 to-transparent pointer-events-none group-hover:top-full transition-all duration-1000" />
                <div className="flex flex-col relative z-10">
                  <span className="font-display-xl text-headline-md font-extrabold text-on-surface tracking-tight">
                    {"1,500+"}
                  </span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                    {"Alumni Magang"}
                  </span>
                </div>
                <div className="flex flex-col relative z-10">
                  <span className="font-display-xl text-headline-md font-extrabold text-primary-container tracking-tight">
                    {"98%"}
                  </span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                    {"Kepuasan Mentoring"}
                  </span>
                </div>
                <div className="flex flex-col relative z-10">
                  <span className="font-display-xl text-headline-md font-extrabold text-secondary tracking-tight">
                    {"50+"}
                  </span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                    {"Jalur Karier Riil"}
                  </span>
                </div>
                <div className="flex flex-col relative z-10">
                  <span className="font-display-xl text-headline-md font-extrabold text-tertiary tracking-tight">
                    {"100%"}
                  </span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                    {"Sertifikasi Resmi"}
                  </span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 relative w-full flex justify-center items-center">
              <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full border border-primary/20 pointer-events-none animate-rotate-slow" />
              <div className="absolute -bottom-14 -left-12 w-48 h-48 rounded-full border border-dashed border-secondary/30 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-tr from-primary-fixed/30 via-tertiary-fixed/20 to-secondary-fixed/30 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow" />
              <div className="relative w-full max-w-lg lg:max-w-none h-[480px] sm:h-[530px] flex items-center justify-center">
                <div className="absolute top-2 right-2 sm:right-6 w-[270px] sm:w-[320px] aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-surface-container-lowest p-2.5 border border-outline-variant/40 rotate-6 hover:rotate-1 hover:scale-105 hover:z-30 hover:shadow-2xl transition-all duration-500 cursor-pointer animate-float-reverse z-10 group">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <img alt={"Praktikum Administrasi & Data Siswa SMK EWF"} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida/ALJJyrCOl5jYl9QyAhIo06UQOyi2L25tZZL1Gw8vq0gM-zfiThwBOcnjTiUPEsGrMFHHwYytcpi0c8LHIcfjfCLGiP0a4JKA_JWXdyfNS9xW3ps6jB0NYTE7OKb-omENAXF_hI6rk4Hu0y5qCCrb6_iEXvUmLHFQK8ewfv5OJERvYs8bTUsq_NtVntpHkmLCUEBqdg6Fs8a9qaYCZDje2VKI41-CF3B9kTJzE8Gp8iQsW3CM" />
                    <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/20 to-transparent flex flex-col justify-end p-4">
                      <span className="font-label-sm text-[10px] uppercase tracking-wider text-secondary-fixed font-bold">
                        {"Praktik Kejuruan Riil"}
                      </span>
                      <p className="font-label-md text-xs font-semibold text-surface leading-snug">
                        {"Lab Administrasi & Sistem Finansial"}
                      </p>
                    </div>
                    <div className="absolute top-3 right-3 bg-surface/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-secondary flex items-center gap-1 shadow-xs">
                      <span className="material-symbols-outlined text-[13px]">
                        {"verified_user"}
                      </span>
                      <span>
                        {"SMK PKL"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-2 left-0 sm:left-4 w-[250px] sm:w-[290px] aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-surface-container-lowest p-2.5 border border-outline-variant/40 -rotate-6 hover:rotate-0 hover:scale-105 hover:z-30 hover:shadow-2xl transition-all duration-500 cursor-pointer animate-float-slow z-10 group">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <img alt={"Brainstorming & Market Research Mentorship"} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida/ALJJyrDCoDdMm4Hm7Z-RI9BwvsejF0Na_stqkpbw-bx5m9eZWppJcE5jgtAW_jt4PBEqvIQ3jcbjWucwsfCkztVXemH0q-2V4kgUnc8zWKusATL84QNYPROydeAOlW5uGNqSMXGGYzQgQi2TK-qA7GkK6Fb2kUUF01k0m4JV9qeDgFPn8EkLSHt33iVOnie1U2C_S2bHFCj2W3jW68q18tzMmfBDzd-p9YYuoSQHVss7VEel8Q" />
                    <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/20 to-transparent flex flex-col justify-end p-4">
                      <span className="font-label-sm text-[10px] uppercase tracking-wider text-primary-fixed font-bold">
                        {"Kolaborasi Tim Riset"}
                      </span>
                      <p className="font-label-md text-xs font-semibold text-surface leading-snug">
                        {"Inkubasi Analisis & Portofolio Derivatif"}
                      </p>
                    </div>
                    <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-primary flex items-center gap-1 shadow-xs">
                      <span className="material-symbols-outlined text-[13px]">
                        {"hub"}
                      </span>
                      <span>
                        {"Team Collab"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="relative w-[280px] sm:w-[340px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-surface-container-lowest p-3 border border-outline-variant/40 -rotate-1 hover:rotate-0 hover:scale-105 transition-all duration-500 z-20 group cursor-pointer animate-float-slow">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <img alt="Mahasiswa dan Mentor EWF Surabaya" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida/ALJJyrDRGGwVcR0l8qEZ63UfjQDR-lzu8K_Die1ibRZQhz8S5dTHyaTiHD1QCRZpnPnzxj1erIG_ajwzDVmS1q2-QoafuL9TkdJMpM-iImNQQT7ullnF3dV4ce7IJOobAU8nHMcV11YZpySY2V__l_TG8ztdtg6vqjm8hCIWT6E76orTzhV2-VAJ_2UjGemd4uUlZGFHv9Crh5NzUD9EBqvgYRzDpJmupENYO38g-IHjaRVr" />
                    <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/25 to-transparent flex flex-col justify-end p-5">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="w-2 h-2 rounded-full bg-primary-fixed animate-ping" />
                        <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed font-bold">
                          {"Eksklusif Surabaya"}
                        </span>
                      </div>
                      <h4 className="font-title-md text-title-md text-surface font-bold leading-snug">
                        {"Kolaborasi & Bimbingan Terstruktur 1-on-1"}
                      </h4>
                      <p className="font-body-sm text-[12px] text-surface-container-high mt-1">
                        {"Pendampingan intensif dari mentor industri pasar finansial berjangka."}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-5 left-5 bg-surface/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[11px] font-bold text-primary-container flex items-center gap-1.5 shadow-md">
                    <span className="material-symbols-outlined text-[15px] text-primary">
                      {"stars"}
                    </span>
                    <span>
                      {"Galeri Magang 2026"}
                    </span>
                  </div>
                </div>
                <div className="absolute -top-3 -right-2 sm:-right-4 bg-surface-container-lowest/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl flex items-center gap-3 rotate-3 hover:rotate-0 transition-transform duration-300 border border-outline-variant/40 z-30 animate-float-slow">
                  <div className="w-11 h-11 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shadow-inner">
                    <span className="material-symbols-outlined text-[24px]">
                      {"trending_up"}
                    </span>
                  </div>
                  <div>
                    <span className="block font-label-sm text-[10px] uppercase tracking-wider text-secondary font-bold">
                      {"CAREER ACCELERATOR"}
                    </span>
                    <span className="font-headline-sm text-sm font-bold text-on-surface">
                      {"EWF Ecosystem"}
                    </span>
                  </div>
                </div>
                <div className="absolute bottom-8 -right-3 sm:-right-6 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 -rotate-2 hover:rotate-0 transition-transform duration-300 border border-outline-variant/40 z-30 animate-float-reverse">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-ping" />
                  <div className="flex flex-col">
                    <span className="font-label-sm text-[11px] font-bold text-on-surface">
                      {"Batch 2026 Terbuka"}
                    </span>
                    <span className="font-body-sm text-[10px] text-secondary font-semibold">
                      {"100% Mentorship Hands-on"}
                    </span>
                  </div>
                </div>
                <div className="absolute top-16 -left-4 sm:-left-8 bg-surface-container-lowest/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg flex items-center gap-2 -rotate-6 hover:rotate-0 transition-transform duration-300 border border-outline-variant/40 z-30 animate-pulse-glow">
                  <div className="w-7 h-7 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant">
                    <span className="material-symbols-outlined text-[16px]">
                      {"workspace_premium"}
                    </span>
                  </div>
                  <span className="font-label-sm text-[11px] font-bold text-on-surface">
                    {"Sertifikasi Industri"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="relative w-full bg-gradient-to-br from-[#f5ece6]/85 via-[#f8f3ec]/90 to-[#edf2e3]/85 px-6 lg:px-12 border-y border-outline-variant/20 overflow-hidden py-12 lg:py-16" id="tentang-kami">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden opacity-35 select-none">
            <svg className="w-full h-full min-w-[1200px]" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 600" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="whyWaveTop" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#A85F46" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#E5C370" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#8A4730" stopOpacity="0.28" />
                </linearGradient>
                <linearGradient id="whyWaveMid" x1="100%" x2="0%" y1="50%" y2="50%">
                  <stop offset="0%" stopColor="#57633D" stopOpacity="0.22" />
                  <stop offset="50%" stopColor="#E5C370" stopOpacity="0.26" />
                  <stop offset="100%" stopColor="#A85F46" stopOpacity="0.20" />
                </linearGradient>
                <linearGradient id="whyWaveBottom" x1="0%" x2="100%" y1="50%" y2="50%">
                  <stop offset="0%" stopColor="#8A4730" stopOpacity="0.26" />
                  <stop offset="50%" stopColor="#C8764A" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#E5C370" stopOpacity="0.24" />
                </linearGradient>
              </defs>
              <path className="animate-wave-flow" d="M -80 180 C 180 80, 360 250, 640 130 C 920 30, 1180 230, 1560 140" stroke="url(#whyWaveTop)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5" />
              <path className="animate-wave-flow-reverse" d="M -60 320 C 240 240, 520 400, 820 300 C 1120 200, 1320 380, 1560 280" stroke="url(#whyWaveMid)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
              <path className="animate-wave-drift-1" d="M -80 430 C 220 320, 520 540, 860 520 C 1140 490, 1340 370, 1560 330" stroke="url(#whyWaveBottom)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5" />
            </svg>
          </div>
          <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none animate-pulse-glow" />
          <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-tertiary-fixed/30 blur-3xl pointer-events-none animate-float-slow" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-8">
              <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-6">
                <div className="relative rounded-3xl overflow-hidden shadow-xl bg-surface p-3 border border-outline-variant/30 group">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Indonesian female intern reviewing company reports and market dashboards on laptop beside smiling senior advisor in contemporary open office, warm terracotta tones and lush indoor office greenery" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmrKRpovZZ1qdaapibdYRxGAKqSBqtn0WqnCmNKpe2iHTRcs0fXqhj5ZwAzuCeKo-eVMazxGqY77QSfIsB5qzo8mDQD3EKDwQTieKpb7_7sOTxEocgJx7d3bEEXvKTqejgeQtte5aXIZCp7FpIZIgM4G7K_0x1mnMmdJgKBXRkGBajoRvJWAcyhgbMCPapK6ofLdNsh5s9P6hQCMRjcbqk--89Ng7UYiBOgKUup4ra" />
                    <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
                    <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-secondary flex items-center gap-1.5 shadow-xs">
                      <span className="material-symbols-outlined text-[14px]">
                        {"spa"}
                      </span>
                      <span>
                        {"Budaya Edukatif & Suportif"}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                        {"Pusat Inkubasi Finansial"}
                      </span>
                      <h4 className="font-title-md text-title-md font-bold text-on-surface">
                        {"Equityworld Futures Surabaya"}
                      </h4>
                    </div>
                    <span className="material-symbols-outlined text-primary-container text-3xl">
                      {"verified"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high/90 border border-outline-variant/40 shadow-xs backdrop-blur-md mb-3">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-secondary font-mono">
                    {"Nilai Keunggulan"}
                  </span>
                </div>
                <div className="relative mb-5 group">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-fixed/40 via-tertiary-fixed/30 to-secondary-fixed/30 blur-md opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
                  <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-md border border-primary/20 shadow-md">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-container to-[#c8764a] text-on-primary flex items-center justify-center shadow-inner shrink-0">
                      <span className="material-symbols-outlined text-[22px]">
                        {"hotel_class"}
                      </span>
                    </div>
                    <h2 className="font-display-xl text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface leading-tight">
                      {"Why "}
                      <span className="bg-gradient-to-r from-primary-container via-[#c8764a] to-tertiary bg-clip-text text-transparent">
                        {"Galeri Magang"}
                      </span>
                      {"?"}
                    </h2>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 w-full gap-4">
                  <div className="rounded-2xl bg-surface/90 backdrop-blur-xs border border-outline-variant/30 shadow-xs flex flex-col hover:-translate-y-1 hover:shadow-md transition-all duration-300 p-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant mb-3 shadow-inner">
                      <span className="material-symbols-outlined text-[22px]">
                        {"supervisor_account"}
                      </span>
                    </div>
                    <h4 className="font-title-md text-title-md font-bold text-on-surface mb-1">
                      {"Mentor Berpengalaman"}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {"Dibimbing langsung oleh praktisi industri di bidangnya masing-masing."}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-surface/90 backdrop-blur-xs border border-outline-variant/30 shadow-xs flex flex-col hover:-translate-y-1 hover:shadow-md transition-all duration-300 p-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant mb-3 shadow-inner">
                      <span className="material-symbols-outlined text-[22px]">
                        {"assignment"}
                      </span>
                    </div>
                    <h4 className="font-title-md text-title-md font-bold text-on-surface mb-1">
                      {"Pelatihan Terstruktur"}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {"Kurikulum jelas dari onboarding sampai proyek akhir."}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-surface/90 backdrop-blur-xs border border-outline-variant/30 shadow-xs flex flex-col hover:-translate-y-1 hover:shadow-md transition-all duration-300 p-4">
                    <div className="w-10 h-10 rounded-xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant mb-3 shadow-inner">
                      <span className="material-symbols-outlined text-[22px]">
                        {"workspace_premium"}
                      </span>
                    </div>
                    <h4 className="font-title-md text-title-md font-bold text-on-surface mb-1">
                      {"Sertifikat & Portofolio"}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {"Bawa pulang bukti pengalaman nyata untuk CV kamu."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="gm-keep relative w-full px-6 lg:px-12 max-w-7xl mx-auto overflow-hidden py-16 lg:py-24 my-6 rounded-3xl bg-gradient-to-b from-[#181614] via-[#141210] to-[#181614] border border-white/10 shadow-2xl" id="program-magang">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
            <svg className="w-full h-full min-w-[1200px]" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 700" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="programWaveGrad1" x1="0%" x2="100%" y1="30%" y2="70%">
                  <stop offset="0%" stopColor="#ffb59d" stopOpacity="0.6" />
                  <stop offset="40%" stopColor="#ffdf96" stopOpacity="0.65" />
                  <stop offset="75%" stopColor="#dbe8b8" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#ffb59d" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="programWaveGrad2" x1="100%" x2="0%" y1="50%" y2="50%">
                  <stop offset="0%" stopColor="#dbe8b8" stopOpacity="0.5" />
                  <stop offset="50%" stopColor="#ffdf96" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#ffb59d" stopOpacity="0.5" />
                </linearGradient>
                <linearGradient id="programWaveGrad3" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffdf96" stopOpacity="0.5" />
                  <stop offset="60%" stopColor="#ffb59d" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#dbe8b8" stopOpacity="0.5" />
                </linearGradient>
                <filter height="160%" id="progWaveGlow" width="160%" x="-30%" y="-30%">
                  <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="5" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path className="animate-wave-drift-1" d="M -80 370 C 220 180, 520 520, 840 310 C 1120 130, 1330 460, 1560 250" filter="url(#progWaveGlow)" opacity="0.35" stroke="url(#programWaveGrad1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5" />
              <path className="animate-wave-drift-2" d="M -60 480 C 240 600, 560 300, 860 490 C 1140 650, 1350 360, 1580 410" opacity="0.28" stroke="url(#programWaveGrad2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
              <path className="animate-wave-drift-1" d="M -100 240 C 200 110, 480 340, 780 190 C 1050 40, 1280 270, 1540 140" opacity="0.3" stroke="url(#programWaveGrad3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5" />
            </svg>
          </div>
          <div className="absolute top-1/4 -left-20 w-[28rem] h-[28rem] rounded-full bg-gradient-to-r from-primary-container/20 to-transparent blur-3xl pointer-events-none -z-10 animate-pulse-glow" />
          <div className="absolute top-1/3 -right-20 w-[28rem] h-[28rem] rounded-full bg-gradient-to-l from-secondary/20 to-transparent blur-3xl pointer-events-none -z-10 animate-float-slow" />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10 mb-10">
            <div className="flex flex-col items-start max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high/90 border border-outline-variant/40 shadow-xs backdrop-blur-md mb-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-semibold tracking-wider uppercase text-primary font-mono">
                  {"Program Pilihan"}
                </span>
              </div>
              <div className="relative mb-3 group">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-fixed/40 via-tertiary-fixed/30 to-secondary-fixed/30 blur-md opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-md border border-primary/20 shadow-md">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-container to-[#c8764a] text-on-primary flex items-center justify-center shadow-inner shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      {"explore"}
                    </span>
                  </div>
                  <h2 className="font-display-xl text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface leading-tight">
                    {"Explore Your "}
                    <span className="bg-gradient-to-r from-primary-container via-[#c8764a] to-tertiary bg-clip-text text-transparent">
                      {"Opportunities"}
                    </span>
                    {"."}
                  </h2>
                </div>
              </div>
              <p className="font-body-lg text-body-lg text-surface-dim mt-3 leading-relaxed">
                {"Galeri Magang menyediakan dua jalur utama untuk akselerasi masa depanmu: Program Magang Mandiri untuk mengasah kompetensi praktis, dan Peluang Lowongan Kerja Profesional di PT Equityworld Futures."}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label-sm text-label-sm text-surface-dim uppercase tracking-wider font-semibold">
                {"Status Penerimaan:"}
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-secondary-fixed/20 text-secondary-fixed border border-secondary-fixed/30 font-label-md text-label-md font-bold shadow-xs backdrop-blur-xs">
                {"Terbuka Sepanjang Tahun"}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 relative z-10 gap-6 lg:gap-8">
            <div className="rounded-3xl bg-surface-container-lowest p-6 lg:p-8 border border-outline-variant/40 shadow-xs flex flex-col justify-between group hover:shadow-md transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-56 h-56 bg-gradient-to-bl from-primary-fixed/30 via-primary-fixed/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-primary-fixed/20 rounded-full blur-xl pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm uppercase tracking-wider font-bold shadow-xs">
                    <span className="material-symbols-outlined text-[16px]">
                      {"school"}
                    </span>
                    {"MAGANG MANDIRI (MAHASISWA & SMK)"}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-bold tracking-wider">
                    {"01 / DUAL TRACK"}
                  </span>
                </div>
                <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-md relative mb-5 border border-outline-variant/30">
                  <img alt="Program Magang Mandiri Galeri Magang" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrB8UPthiaqisFhrJpZtJdPFfU0_zE_NjxWbczssq2kg2byCTrxDOV5Ul33_S2UfC7r_6E6gXDwM9v4_pFqM0dJ3g3diou0HYikzxvzRnXcxKNKfMp3dfG__cn3XdqemN_7TeTrL_rIOoWN-u2oC4yQH4aP9T48K5YhSuw-T0N_N7YtnBQjwFhLSK9tOLupiNzrqSicrpcAAPfRjqOy7-cS7dpNVq8EyYb6jqG6Rm9rN" />
                  <div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-lg font-label-sm text-label-sm text-on-surface font-semibold shadow-xs border border-outline-variant/30">
                    {"Fleksibilitas Durasi: 3 - 6 Bulan"}
                  </div>
                </div>
                <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">
                  {"Program Magang Mandiri"}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                  {"Program magang praktis yang dirancang bagi mahasiswa perguruan tinggi dan siswa SMK untuk mendapatkan pendampingan intensif, pengalaman industri riil, dan portofolio profesional siap kerja."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-surface-container pt-5 relative z-10">
                <a className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-primary-container text-on-primary font-label-md text-label-md font-bold hover:bg-primary transition-colors shadow-md hover:-translate-y-0.5" href="/register">
                  {"Daftar Magang Mandiri"}
                </a>
                <button className="px-5 py-3.5 rounded-full bg-surface-container text-on-surface border border-outline-variant/30 font-label-md text-label-md font-semibold hover:bg-surface-container-high transition-colors" data-modal-open="modal-mahasiswa">
                  {"Detail Magang"}
                </button>
              </div>
            </div>
            <div className="rounded-3xl bg-surface-container-lowest p-6 lg:p-8 border border-outline-variant/40 shadow-xs flex flex-col justify-between group hover:shadow-md transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-56 h-56 bg-gradient-to-bl from-secondary-fixed/30 via-secondary-fixed/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-secondary-fixed/20 rounded-full blur-xl pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase tracking-wider font-bold shadow-xs">
                    <span className="material-symbols-outlined text-[16px]">
                      {"work"}
                    </span>
                    {"KARIER PROFESIONAL (FULL-TIME)"}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-bold tracking-wider">
                    {"02 / DUAL TRACK"}
                  </span>
                </div>
                <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-md relative mb-5 border border-outline-variant/30">
                  <img alt="Peluang Karier dan Lowongan Kerja EWF" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrBEPb3ebA0bsupt_yxYGfcdl6yAxDCt-Mzx5P5E4xtBfQvLFqj2myeH_k-n_sw6tevamrGvq3gg7S3QyO6G236oKpWRK70NPQKXS_Gqyo89svsAmSX6MuKYmXcKn6JT26tKX8Wb02nHEiAXSgwqSCXXjguudEssYAR_Bifq7flOYsV5E6KYs4xTxlUJOZwHo_aS8Pmj7WnXQZbvqEf6NRfORGurZhnMUUoBihi6w7fJ" />
                  <div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-lg font-label-sm text-label-sm text-on-surface font-semibold shadow-xs border border-outline-variant/30">
                    {"Full-time & Fast-Track MT"}
                  </div>
                </div>
                <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-3 group-hover:text-secondary transition-colors">
                  {"Lowongan Kerja Profesional"}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                  {"Peluang karier akseleratif bagi fresh graduate dan talenta muda berpengalaman untuk berkarya secara permanen di institusi finansial dan komoditi berjangka bergengsi di Indonesia."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-surface-container pt-5 relative z-10">
                <a className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-secondary text-on-secondary font-label-md text-label-md font-bold hover:bg-on-secondary-fixed-variant transition-colors shadow-md hover:-translate-y-0.5" href="/lowongan">
                  {"Lihat Lowongan Kerja"}
                </a>
                <button className="px-5 py-3.5 rounded-full bg-surface-container text-on-surface border border-outline-variant/30 font-label-md text-label-md font-semibold hover:bg-surface-container-high transition-colors" data-modal-open="modal-mt">
                  {"Panduan Karier"}
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="relative w-full px-6 lg:px-12 max-w-7xl mx-auto overflow-hidden py-10 lg:py-14" id="lowongan-kerja">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary-fixed/15 blur-3xl pointer-events-none -z-10" />
          <div className="relative z-10 mb-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="flex flex-col items-start max-w-2xl">
                <div className="relative mb-3 group">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-fixed/40 via-tertiary-fixed/30 to-secondary-fixed/30 blur-md opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
                  <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-md border border-primary/20 shadow-md">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-container to-[#c8764a] text-on-primary flex items-center justify-center shadow-inner shrink-0">
                      <span className="material-symbols-outlined text-[22px]">
                        {"school"}
                      </span>
                    </div>
                    <h2 className="font-display-xl text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface leading-tight">
                      {"Program "}
                      <span className="bg-gradient-to-r from-primary-container via-[#c8764a] to-tertiary bg-clip-text text-transparent">
                        {"Magang Populer"}
                      </span>
                      {"."}
                    </h2>
                  </div>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
                  {"Pilihan posisi magang mandiri terfavorit bagi mahasiswa perguruan tinggi (MBKM) dan siswa SMK (PKL) untuk mengasah kompetensi industri riil."}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold uppercase tracking-wider shadow-xs">
                  {"Terbuka Untuk Mahasiswa & SMK"}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-3xl bg-surface-container-lowest p-6 shadow-md flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-outline-variant/30 group relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-secondary-fixed/30 blur-lg pointer-events-none group-hover:scale-150 transition-transform" />
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-[11px] font-bold uppercase tracking-wider group-hover:ring-2 group-hover:ring-secondary/30 transition-all">
                      {"Mahasiswa S1 / D4"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label-sm text-[11px] text-outline font-semibold">
                      <span className="material-symbols-outlined text-[14px] text-secondary">
                        {"terminal"}
                      </span>
                      {"MBKM Bersertifikat "}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-2.5 group-hover:text-primary transition-colors">
                    {"Informatika"}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-5 leading-relaxed">
                    {"Pengembangan sistem internal, pemeliharaan basis data digital, automasi workflow operasional, dan integrasi dashboard analitik finansial modern."}
                  </p>
                  <div className="space-y-2.5 font-label-sm text-label-sm text-on-surface-variant mb-5 bg-surface-container-low/70 p-4 rounded-2xl border border-outline-variant/20">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        {"schedule"}
                      </span>
                      <span>
                        {"Durasi: 3 - 6 Bulan (Fleksibel MBKM)"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        {"location_on"}
                      </span>
                      <span>
                        {"Surabaya Pusat (Hybrid / On-site)"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        {"workspace_premium"}
                      </span>
                      <span>
                        {"Sertifikat Resmi"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-surface-container">
                  <a className="flex-1 py-3 rounded-full bg-primary-container text-on-primary text-center font-label-md text-label-md font-bold hover:bg-primary transition-colors shadow-xs" href="https://wa.me/6289673014646?text=Halo%20Admin,%20saya%20ingin%20mendaftar%20Magang%20Jurusan%20Informatika" target="_blank">
                    {"Lamar Magang"}
                  </a>
                  <button className="px-4 py-3 rounded-full bg-surface-container text-center font-label-sm text-label-sm text-on-surface-variant font-semibold hover:bg-surface-container-high transition-colors" data-modal-open="modal-mahasiswa">
                    {"Detail"}
                  </button>
                </div>
              </div>
              <div className="rounded-3xl bg-surface-container-lowest p-6 shadow-md flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-outline-variant/30 group relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-primary-fixed/30 blur-lg pointer-events-none group-hover:scale-150 transition-transform" />
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-[11px] font-bold uppercase tracking-wider group-hover:ring-2 group-hover:ring-secondary/30 transition-all">
                      {"Mahasiswa S1 / D4"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label-sm text-[11px] text-outline font-semibold">
                      <span className="material-symbols-outlined text-[14px] text-secondary">
                        {"campaign"}
                      </span>
                      {"Portofolio Publikasi "}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-2.5 group-hover:text-primary transition-colors">
                    {"Ilmu Komunikasi"}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-5 leading-relaxed">
                    {"Merancang strategi public relations, penyusunan siaran pers, pengelolaan media sosial korporat, dan kampanye komunikasi edukasi finansial publik."}
                  </p>
                  <div className="space-y-2.5 font-label-sm text-label-sm text-on-surface-variant mb-5 bg-surface-container-low/70 p-4 rounded-2xl border border-outline-variant/20">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        {"schedule"}
                      </span>
                      <span>
                        {"Durasi: 3 - 6 Bulan (Fleksibel MBKM)"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        {"location_on"}
                      </span>
                      <span>
                        {"Surabaya Pusat (Hybrid)"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        {"photo_camera"}
                      </span>
                      <span>
                        {"Akses Media & Portofolio Terbit"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-surface-container">
                  <a className="flex-1 py-3 rounded-full bg-primary-container text-on-primary text-center font-label-md text-label-md font-bold hover:bg-primary transition-colors shadow-xs" href="https://wa.me/6289673014646?text=Halo%20Admin,%20saya%20ingin%20mendaftar%20Magang%20Jurusan%20Ilmu%20Komunikasi" target="_blank">
                    {"Lamar Magang"}
                  </a>
                  <button className="px-4 py-3 rounded-full bg-surface-container text-center font-label-sm text-label-sm text-on-surface-variant font-semibold hover:bg-surface-container-high transition-colors" data-modal-open="modal-mahasiswa">
                    {"Detail"}
                  </button>
                </div>
              </div>
              <div className="rounded-3xl bg-surface-container-lowest p-6 shadow-md flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-outline-variant/30 group relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-tertiary-fixed/30 blur-lg pointer-events-none group-hover:scale-150 transition-transform" />
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-[11px] font-bold uppercase tracking-wider group-hover:ring-2 group-hover:ring-tertiary/30 transition-all">
                      {"Mahasiswa / SMK"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label-sm text-[11px] text-outline font-semibold">
                      <span className="material-symbols-outlined text-[14px] text-tertiary">
                        {"receipt_long"}
                      </span>
                      {"Praktik Riil "}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-2.5 group-hover:text-primary transition-colors">
                    {"Akuntansi"}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-5 leading-relaxed">
                    {"Praktik tata kelola pembukuan transaksi harian, rekonsiliasi data kas & bank, pengarsipan bukti perpajakan, serta penyusunan laporan keuangan pendukung."}
                  </p>
                  <div className="space-y-2.5 font-label-sm text-label-sm text-on-surface-variant mb-5 bg-surface-container-low/70 p-4 rounded-2xl border border-outline-variant/20">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-tertiary">
                        {"schedule"}
                      </span>
                      <span>
                        {"Durasi: 3 - 6 Bulan (MBKM / PKL SMK)"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-tertiary">
                        {"location_on"}
                      </span>
                      <span>
                        {"Surabaya Pusat (On-site Office)"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-tertiary">
                        {"account_balance"}
                      </span>
                      <span>
                        {"Sertifikat Industri"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-surface-container">
                  <a className="flex-1 py-3 rounded-full bg-primary-container text-on-primary text-center font-label-md text-label-md font-bold hover:bg-primary transition-colors shadow-xs" href="https://wa.me/6289673014646?text=Halo%20Admin,%20saya%20ingin%20mendaftar%20Magang%20Jurusan%20Akuntansi" target="_blank">
                    {"Lamar Magang"}
                  </a>
                  <button className="px-4 py-3 rounded-full bg-surface-container text-center font-label-sm text-label-sm text-on-surface-variant font-semibold hover:bg-surface-container-high transition-colors" data-modal-open="modal-mahasiswa">
                    {"Detail"}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-outline-variant/30 relative z-10 pt-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="flex flex-col items-start max-w-2xl">
                <div className="relative mb-3 group">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-fixed/40 via-tertiary-fixed/30 to-secondary-fixed/30 blur-md opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
                  <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-md border border-primary/20 shadow-md">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-container to-[#c8764a] text-on-primary flex items-center justify-center shadow-inner shrink-0">
                      <span className="material-symbols-outlined text-[22px]">
                        {"school"}
                      </span>
                    </div>
                    <h2 className="font-display-xl text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface leading-tight">
                      {"Lowongan "}
                      <span className="bg-gradient-to-r from-primary-container via-[#c8764a] to-tertiary bg-clip-text text-transparent">
                        {"Kerja Populer"}
                      </span>
                      {"."}
                    </h2>
                  </div>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
                  {"Peluang karier permanen dan jalur akselerasi kepemimpinan di PT Equityworld Futures bagi fresh graduate maupun talenta berpengalaman."}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-primary-fixed/30 text-on-primary-fixed-variant font-label-sm text-label-sm font-bold uppercase tracking-wider shadow-xs">
                  {"FULL-TIME • SURABAYA BRANCH"}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-3xl bg-surface-container-lowest p-6 shadow-md flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-outline-variant/30 group relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-primary-fixed/30 blur-lg pointer-events-none group-hover:scale-150 transition-transform" />
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-[11px] font-bold uppercase tracking-wider group-hover:ring-2 group-hover:ring-primary/30 transition-all">
                      {"POSISI UNGGULAN"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label-sm text-[11px] text-outline font-semibold">
                      <span className="material-symbols-outlined text-[14px] text-primary">
                        {"group"}
                      </span>
                      {"142 Pelamar"}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-2.5 group-hover:text-primary transition-colors">
                    {"Bisnis Konsultan"}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-5 leading-relaxed">
                    {"Mengembangkan kemitraan bisnis strategis, memberikan konsultasi portofolio investasi terpercaya, serta menganalisis dinamika pasar finansial global."}
                  </p>
                  <div className="space-y-2.5 font-label-sm text-label-sm text-on-surface-variant mb-5 bg-surface-container-low/70 p-4 rounded-2xl border border-outline-variant/20">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-primary">
                        {"school"}
                      </span>
                      <span>
                        {"D3 / D4 / S1 (Semua Jurusan)"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-primary">
                        {"badge"}
                      </span>
                      <span>
                        {"Kualifikasi Usia: 21 - 35 Tahun"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-primary">
                        {"location_on"}
                      </span>
                      <span>
                        {"Surabaya Pusat (On-site Office)"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-surface-container">
                  <a className="flex-1 py-3 rounded-full bg-primary-container text-on-primary text-center font-label-md text-label-md font-bold hover:bg-primary transition-colors shadow-xs" href="https://wa.me/6289673014646?text=Halo%20Admin,%20saya%20ingin%20melamar%20posisi%20Bisnis%20Konsultan" target="_blank">
                    {"Lamar Sekarang"}
                  </a>
                  <button className="px-4 py-3 rounded-full bg-surface-container text-center font-label-sm text-label-sm text-on-surface-variant font-semibold hover:bg-surface-container-high transition-colors" data-modal-open="modal-mt">
                    {"Detail"}
                  </button>
                </div>
              </div>
              <div className="rounded-3xl bg-surface-container-lowest p-6 shadow-md flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-outline-variant/30 group relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-secondary-fixed/30 blur-lg pointer-events-none group-hover:scale-150 transition-transform" />
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-[11px] font-bold uppercase tracking-wider group-hover:ring-2 group-hover:ring-secondary/30 transition-all">
                      {"ADMINISTRASI"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label-sm text-[11px] text-outline font-semibold">
                      <span className="material-symbols-outlined text-[14px] text-secondary">
                        {"group"}
                      </span>
                      {"86 Pelamar"}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-2.5 group-hover:text-primary transition-colors">
                    {"Admin"}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-5 leading-relaxed">
                    {"Mengelola tata persuratan korporat, rekapitulasi data operasional harian kantor, koordinasi logistik internal, dan administrasi kepegawaian cabang."}
                  </p>
                  <div className="space-y-2.5 font-label-sm text-label-sm text-on-surface-variant mb-5 bg-surface-container-low/70 p-4 rounded-2xl border border-outline-variant/20">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        {"assignment"}
                      </span>
                      <span>
                        {"Min. SMA / SMK (D3/S1 terbuka)"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        {"badge"}
                      </span>
                      <span>
                        {"Kualifikasi Usia: 18 - 32 Tahun"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        {"location_on"}
                      </span>
                      <span>
                        {"Surabaya Pusat (Kantor EWF)"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-surface-container">
                  <a className="flex-1 py-3 rounded-full bg-primary-container text-on-primary text-center font-label-md text-label-md font-bold hover:bg-primary transition-colors shadow-xs" href="https://wa.me/6289673014646?text=Halo%20Admin,%20saya%20ingin%20melamar%20posisi%20Admin" target="_blank">
                    {"Lamar Sekarang"}
                  </a>
                  <button className="px-4 py-3 rounded-full bg-surface-container text-center font-label-sm text-label-sm text-on-surface-variant font-semibold hover:bg-surface-container-high transition-colors" data-modal-open="modal-mt">
                    {"Detail"}
                  </button>
                </div>
              </div>
              <div className="rounded-3xl bg-surface-container-lowest p-6 shadow-md flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-outline-variant/30 group relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-tertiary-fixed/30 blur-lg pointer-events-none group-hover:scale-150 transition-transform" />
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-[11px] font-bold uppercase tracking-wider group-hover:ring-2 group-hover:ring-tertiary/30 transition-all">
                      {"DATA & ANALITIK"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label-sm text-[11px] text-outline font-semibold">
                      <span className="material-symbols-outlined text-[14px] text-tertiary">
                        {"group"}
                      </span>
                      {"114 Pelamar"}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-2.5 group-hover:text-primary transition-colors">
                    {"Data Analisis"}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-5 leading-relaxed">
                    {"Mengolah dataset pasar komoditi dan tren transaksi, menyusun visualisasi data interaktif, serta memberikan insight kuantitatif untuk manajerial."}
                  </p>
                  <div className="space-y-2.5 font-label-sm text-label-sm text-on-surface-variant mb-5 bg-surface-container-low/70 p-4 rounded-2xl border border-outline-variant/20">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-tertiary">
                        {"query_stats"}
                      </span>
                      <span>
                        {"S1 / D4 SI / IT / Statistika"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-tertiary">
                        {"badge"}
                      </span>
                      <span>
                        {"Kualifikasi Usia: 22 - 28 Tahun"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-tertiary">
                        {"location_on"}
                      </span>
                      <span>
                        {"Surabaya Pusat (On-site Office)"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-surface-container">
                  <a className="flex-1 py-3 rounded-full bg-primary-container text-on-primary text-center font-label-md text-label-md font-bold hover:bg-primary transition-colors shadow-xs" href="https://wa.me/6289673014646?text=Halo%20Admin,%20saya%20ingin%20melamar%20posisi%20Data%20Analisis" target="_blank">
                    {"Lamar Sekarang"}
                  </a>
                  <button className="px-4 py-3 rounded-full bg-surface-container text-center font-label-sm text-label-sm text-on-surface-variant font-semibold hover:bg-surface-container-high transition-colors" data-modal-open="modal-mt">
                    {"Detail"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="relative w-full py-20 lg:py-28 bg-surface-container-low/80 backdrop-blur-xs px-6 lg:px-12 border-y border-outline-variant/20 overflow-hidden" id="daftar">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-fixed/10 via-tertiary-fixed/10 to-secondary-fixed/15 opacity-60" />
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-30">
            <svg className="w-full h-full min-w-[1200px]" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 520" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="journeyFlowGradPrimary" x1="0%" x2="100%" y1="50%" y2="50%">
                  <stop offset="0%" stopColor="#A85F46" stopOpacity="0.75" />
                  <stop offset="30%" stopColor="#E5C370" stopOpacity="0.85" />
                  <stop offset="70%" stopColor="#57633D" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#70570C" stopOpacity="0.75" />
                </linearGradient>
                <linearGradient id="journeyFlowGradSecondary" x1="100%" x2="0%" y1="50%" y2="50%">
                  <stop offset="0%" stopColor="#E5C370" stopOpacity="0.75" />
                  <stop offset="50%" stopColor="#A85F46" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#57633D" stopOpacity="0.75" />
                </linearGradient>
              </defs>
              <path className="animate-wave-drift-1" d="M -60 170 C 220 80, 500 260, 780 130 C 1060 10, 1300 220, 1540 120" opacity="0.75" stroke="url(#journeyFlowGradPrimary)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5" />
              <path className="animate-wave-drift-2" d="M -80 340 C 240 440, 520 230, 820 370 C 1120 480, 1340 270, 1560 350" opacity="0.65" stroke="url(#journeyFlowGradSecondary)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
            </svg>
          </div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-20 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high/90 border border-outline-variant/40 shadow-xs backdrop-blur-md mb-3">
                <span className="w-2 h-2 rounded-full bg-tertiary" />
                <span className="text-xs font-semibold tracking-wider uppercase text-on-surface-variant font-mono">
                  {"Tahapan Pendaftaran"}
                </span>
              </div>
              <div className="relative mb-3 group">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-fixed/40 via-tertiary-fixed/30 to-secondary-fixed/30 blur-md opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-md border border-primary/20 shadow-md">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-container to-[#c8764a] text-on-primary flex items-center justify-center shadow-inner shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      {"timeline"}
                    </span>
                  </div>
                  <h2 className="font-display-xl text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface leading-tight">
                    {"Your Journey "}
                    <span className="bg-gradient-to-r from-primary-container via-[#c8764a] to-tertiary bg-clip-text text-transparent">
                      {"Starts Here"}
                    </span>
                    {"."}
                  </h2>
                </div>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
                {"Lima langkah teratur, transparan, dan tanpa dipungut biaya apapun dari awal seleksi hingga hari pertama penyambutan resmi."}
              </p>
            </div>
            <div className="relative">
              <div className="hidden md:block absolute top-9 left-[8%] right-[8%] h-[2px] bg-outline-variant/40 overflow-hidden pointer-events-none -z-0 opacity-60">
                <div className="w-full h-full bg-gradient-to-r from-primary-container via-tertiary to-secondary opacity-70 animate-shimmer-flow" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 lg:gap-8 relative z-10">
                <div className="flex flex-col items-start bg-surface-container-lowest/90 backdrop-blur-xs md:bg-surface-container-low/95 p-5 md:p-3 rounded-2xl border border-outline-variant/20 md:border-transparent transition-all duration-300 hover:-translate-y-1 group">
                  <div className="flex items-center justify-between w-full mb-5 relative z-10">
                    <span className="font-display-xl text-3xl font-extrabold text-primary-container leading-none bg-surface-container-low px-1.5 py-0.5 rounded-lg">
                      {"01"}
                    </span>
                    <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-md ring-4 ring-surface-container-low shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        {"person_add"}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-title-md text-title-md font-bold text-on-surface mb-2">
                    {"Create Account"}
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {"Daftar akun baru menggunakan alamat surel aktif dan nomor WhatsApp resmi untuk koordinasi verifikasi instan."}
                  </p>
                </div>
                <div className="flex flex-col items-start bg-surface-container-lowest/90 backdrop-blur-xs md:bg-surface-container-low/95 p-5 md:p-3 rounded-2xl border border-outline-variant/20 md:border-transparent transition-all duration-300 hover:-translate-y-1 group">
                  <div className="flex items-center justify-between w-full mb-5 relative z-10">
                    <span className="font-display-xl text-3xl font-extrabold text-outline-variant leading-none group-hover:text-primary transition-colors bg-surface-container-low px-1.5 py-0.5 rounded-lg">
                      {"02"}
                    </span>
                    <div className="w-12 h-12 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shadow-xs ring-4 ring-surface-container-low shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        {"travel_explore"}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-title-md text-title-md font-bold text-on-surface mb-2">
                    {"Choose Program"}
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {"Pilih jalur yang sesuai: Magang Mahasiswa MBKM, PKL Siswa SMK Kejuruan, atau Lowongan Karier Profesional."}
                  </p>
                </div>
                <div className="flex flex-col items-start bg-surface-container-lowest/90 backdrop-blur-xs md:bg-surface-container-low/95 p-5 md:p-3 rounded-2xl border border-outline-variant/20 md:border-transparent transition-all duration-300 hover:-translate-y-1 group">
                  <div className="flex items-center justify-between w-full mb-5 relative z-10">
                    <span className="font-display-xl text-3xl font-extrabold text-outline-variant leading-none group-hover:text-primary transition-colors bg-surface-container-low px-1.5 py-0.5 rounded-lg">
                      {"03"}
                    </span>
                    <div className="w-12 h-12 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shadow-xs ring-4 ring-surface-container-low shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        {"badge"}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-title-md text-title-md font-bold text-on-surface mb-2">
                    {"Complete Profile"}
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {"Lengkapi data diri, unggah Curriculum Vitae (CV) teranyar, transkrip nilai, dan surat rekomendasi kampus atau sekolah."}
                  </p>
                </div>
                <div className="flex flex-col items-start bg-surface-container-lowest/90 backdrop-blur-xs md:bg-surface-container-low/95 p-5 md:p-3 rounded-2xl border border-outline-variant/20 md:border-transparent transition-all duration-300 hover:-translate-y-1 group">
                  <div className="flex items-center justify-between w-full mb-5 relative z-10">
                    <span className="font-display-xl text-3xl font-extrabold text-outline-variant leading-none group-hover:text-primary transition-colors bg-surface-container-low px-1.5 py-0.5 rounded-lg">
                      {"04"}
                    </span>
                    <div className="w-12 h-12 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shadow-xs ring-4 ring-surface-container-low shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        {"send_and_archive"}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-title-md text-title-md font-bold text-on-surface mb-2">
                    {"Submit Application"}
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {"Kirimkan berkas secara online. Tim verifikasi kami akan meninjau kelengkapan dokumen dalam kurun 1x24 jam kerja."}
                  </p>
                </div>
                <div className="flex flex-col items-start bg-surface-container-lowest/90 backdrop-blur-xs md:bg-surface-container-low/95 p-5 md:p-3 rounded-2xl border border-outline-variant/20 md:border-transparent transition-all duration-300 hover:-translate-y-1 group">
                  <div className="flex items-center justify-between w-full mb-5 relative z-10">
                    <span className="font-display-xl text-3xl font-extrabold text-secondary leading-none bg-surface-container-low px-1.5 py-0.5 rounded-lg">
                      {"05"}
                    </span>
                    <div className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-md ring-4 ring-surface-container-low shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        {"celebration"}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-title-md text-title-md font-bold text-on-surface mb-2">
                    {"Onboarding"}
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {"Wawancara santai pengenalan divisi, pembagian badge peserta, dan hari orientasi perdana di kantor pusat Surabaya."}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-20 relative z-10">
              <div className="relative mb-3 group">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-fixed/40 via-tertiary-fixed/30 to-secondary-fixed/30 blur-md opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
              </div>
            </div>
          </div>
        </section>
        <section className="gm-keep relative w-full py-24 lg:py-32 bg-gradient-to-b from-[#2a2622] via-[#211e1b] to-[#1c1916] text-surface px-6 lg:px-12 overflow-hidden" id="galeri">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-20">
            <svg className="w-full h-full min-w-[1200px]" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 800" xmlns="http://www.w3.org/2000/svg">
              <path className="animate-wave-flow" d="M -80 340 C 220 180, 480 490, 800 280 C 1120 70, 1320 440, 1560 260" opacity="0.6" stroke="#FFDBD0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
              <path className="animate-wave-flow-reverse" d="M -60 560 C 260 700, 540 380, 860 600 C 1140 760, 1360 460, 1580 540" opacity="0.55" stroke="#E5C370" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5" />
            </svg>
          </div>
          <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-primary-container/15 blur-3xl pointer-events-none animate-pulse-glow" />
          <div className="absolute bottom-10 right-1/4 w-[30rem] h-[30rem] rounded-full bg-tertiary/15 blur-3xl pointer-events-none animate-float-slow" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="flex flex-col items-start max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high/90 border border-outline-variant/40 shadow-xs backdrop-blur-md mb-3">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-primary font-mono">
                    {"Galeri Kegiatan & Fasilitas"}
                  </span>
                </div>
                <div className="relative mb-3 group">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-fixed/40 via-tertiary-fixed/30 to-secondary-fixed/30 blur-md opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
                  <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-md border border-primary/20 shadow-md">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-container to-[#c8764a] text-on-primary flex items-center justify-center shadow-inner shrink-0">
                      <span className="material-symbols-outlined text-[22px]">
                        {"photo_camera"}
                      </span>
                    </div>
                    <h2 className="font-display-xl text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface leading-tight">
                      {"Moments of "}
                      <span className="bg-gradient-to-r from-primary-container via-[#c8764a] to-tertiary bg-clip-text text-transparent">
                        {"Growth."}
                      </span>
                    </h2>
                  </div>
                </div>
                <p className="font-body-lg text-body-lg text-surface-container-high mt-2">
                  {" Kilasan dinamika keseharian para pemagang, mentoring intensif, presentasi portofolio, dan kehangatan kultur kerja di PT Equityworld Futures. "}
                </p>
              </div>
              <div className="flex items-center gap-2 text-primary-fixed font-label-md text-label-md font-bold px-4 py-2 rounded-full bg-surface/10 backdrop-blur-md border border-white/10">
                <span>
                  {"Dokumentasi Resmi 2025/2026"}
                </span>
                <span className="material-symbols-outlined text-[18px]">
                  {"photo_camera"}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="gm-keep md:col-span-7 rounded-3xl overflow-hidden shadow-2xl group relative aspect-[16/10] bg-inverse-surface border border-white/10">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100" data-alt="Interactive professional business mentoring workshop in a contemporary boardroom, diverse Indonesian university interns actively participating and listening to branch manager presentation, bright natural daylight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcF371j3GHGhLQrv4czKnuJSGqAx9V7MckUMeAaxJlb46CgNC8PZyQ0kifKLFKtwwh92Il_wR4hiP9rEZs39e9Ba1ct7-t3dbJom0EVJ6mhe-puO238KAbZ-xQ7d_1Xrfqc4c4eYSua468r8DdoU55RUehGO9ZmqsLCERLFbjj-Z974aVON53NiY5wcBMIcsypsEeFAvDCRHu3zYKVc_hjXdEwGPww-Mr9kVrqtGCK" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent flex flex-col justify-end p-6 lg:p-8">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed font-bold mb-1">
                    {"Executive Mentoring Room"}
                  </span>
                  <h4 className="font-title-md text-title-md font-bold text-surface">
                    {"Sesi Bedah Pasar Finansial & Strategi Investasi"}
                  </h4>
                </div>
              </div>
              <div className="gm-keep md:col-span-5 rounded-3xl overflow-hidden shadow-2xl group relative aspect-[4/5] bg-inverse-surface border border-white/10">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100" data-alt="Confident young Indonesian female intern delivering a strategy pitch presentation in front of an analytical projection screen in a modern conference room, warm professional ambient light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDHlBQuFfsSyWF7XlfCdBcXWoOQh2F4LctvrM_kHT_kPHahBHIkX75CKHpOD-hlmLvqBtcfCNK0lTzSxMmgn3FtHAVSOrMKMSqYeJ8J4ajHLeMrrjlhROr7B5jsFleXF0Z6fL0JbUFowvC11ik7qW2pdTMLkTI-VSLUMEuMkVJ_dL8kxhDILnLf2iO4ZiRve6SHHU0FcNWR7BuRyi3lGIwKJmhM4RJcm7b0eSpPTXN" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent flex flex-col justify-end p-6 lg:p-8">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed font-bold mb-1">
                    {"Leadership Showcase"}
                  </span>
                  <h4 className="font-title-md text-title-md font-bold text-surface">
                    {"Presentasi Riset Portofolio di Hadapan Direksi"}
                  </h4>
                </div>
              </div>
              <div className="gm-keep md:col-span-4 rounded-3xl overflow-hidden shadow-xl group relative aspect-[4/3] bg-inverse-surface border border-white/10">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100" data-alt="Small group of smiling creative interns brainstorming with sticky notes on glass wall in an open office studio, warm terracotta decor, dynamic collaborative energy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDx4QXiS2elXJNt-7a9v4iis9qMnlKOOGLjOH8XwX9CEHqioJGS56BGVUbostQOwa1SMmyFPBXMuDR1bteTVPtn7FFE9hqBinSdWmB9AbfuwwRH2-Tz9mMOMNR7AS6HZ7QWkEHD7aK7Vt5O01r2BNs98Ntrl-PpsaT0XApNY77DwEyMMvpDCxCU8XTJ3KUC_q5bKr_uBcbs2yY8W0R2oVudRF4LGTzcycDyTeMyWLWX" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-5">
                  <h4 className="font-label-md text-label-md font-bold text-surface">
                    {"Brainstorming Tim Riset Digital"}
                  </h4>
                </div>
              </div>
              <div className="gm-keep md:col-span-4 rounded-3xl overflow-hidden shadow-xl group relative aspect-[4/3] bg-inverse-surface border border-white/10">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100" data-alt="Two Indonesian vocational SMK high school interns wearing badges discussing technical assignments on desktop monitors with mentor assistance, modern clean office setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9C5Dy01Y1j8PS0aZLGPfIIKpEO9B8mXKyXoQ7xgLWL2lxS_Sr8At6gsGTdAZoCaWiHfRu5ocEAlqQx17sJ-wVVqKhfI31ZsyAkiobZxjXISVCYqzbZwVcJKbxpo9e3oKYwn_WsIAgLht7tL7zP1bkrqx_MEGSNPs67-liVBERNjR56NwteivmMUDTSWCu1K-wIV_DIvoLcGkmKDIF3tGSInKLtJ53ofoSWP6yihG4" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-5">
                  <h4 className="font-label-md text-label-md font-bold text-surface">
                    {"Praktikum Administrasi & Data Operasional"}
                  </h4>
                </div>
              </div>
              <div className="gm-keep md:col-span-4 rounded-3xl overflow-hidden shadow-xl group relative aspect-[4/3] bg-inverse-surface border border-white/10">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100" data-alt="Joyful graduation ceremony moment for internship cohort holding official certified certificates together with branch directors in celebration, corporate banners in background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD23WYES85m9FR2BPYrCbWHA_D1eZn_--Ol5U_frrrm9t98Iqb9IYIh29nIbpLaEmda_zDfBpFK-2jEY_TXs3OoLWm_6eNZAXXGkjrIO3nO2FjKz0TI9oJVWlYkXL5TPeeY_raKeMgJoLkSDQupUY16u8mvKba44_LtZtSr58m3trKYdOrMfqwfK0YwgMdPw99Uk2yD1L-Q20OYlEW_jo13xIBspj8-BHGTNdjyjqdr" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-5">
                  <h4 className="font-label-md text-label-md font-bold text-surface">
                    {"Graduation Cohort & Sertifikasi Resmi"}
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="relative w-full py-20 lg:py-28 bg-gradient-to-br from-[#f8f5ee]/85 via-[#f1ebe2]/90 to-[#e7ede0]/85 px-6 lg:px-12 border-b border-outline-variant/20 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-secondary-fixed/35 blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high/90 border border-outline-variant/40 shadow-xs backdrop-blur-md mb-3">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                <span className="text-xs font-semibold tracking-wider uppercase text-secondary font-mono">
                  {"Suara Alumni Magang"}
                </span>
              </div>
              <div className="relative mb-4 group">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-fixed/40 via-tertiary-fixed/30 to-secondary-fixed/30 blur-md opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-md border border-primary/20 shadow-md">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-secondary to-[#57633d] text-on-secondary flex items-center justify-center shadow-inner shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      {"record_voice_over"}
                    </span>
                  </div>
                  <h2 className="font-display-xl text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface leading-tight">
                    {"Real Stories. "}
                    <span className="bg-gradient-to-r from-primary-container via-[#c8764a] to-tertiary bg-clip-text text-transparent">
                      {"Real Growth."}
                    </span>
                  </h2>
                </div>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                {"Dengarkan langsung transformasi nyata dari mereka yang telah merasakan pendampingan terstruktur di GALERI MAGANG."}
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 rounded-3xl bg-secondary text-on-secondary p-8 lg:p-12 shadow-xl flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute -top-6 -right-6 text-on-secondary/10 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                  <span className="material-symbols-outlined text-[160px] leading-none">
                    {"format_quote"}
                  </span>
                </div>
                <div className="absolute bottom-0 right-0 w-48 h-48 bg-tertiary-fixed/10 rounded-tl-full pointer-events-none" />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-on-secondary/15 font-label-sm text-label-sm uppercase tracking-wider text-surface mb-8 border border-white/20 shadow-xs">
                    <span className="material-symbols-outlined text-[14px] text-tertiary-fixed">
                      {"stars"}
                    </span>
                    <span>
                      {"Alumni Magang Mahasiswa MBKM"}
                    </span>
                  </div>
                  <p className="font-headline-sm text-title-md lg:text-headline-sm font-normal text-surface leading-relaxed mb-8 italic">
                    {" “Magang di GALERI MAGANG PT Equityworld Futures memberikan saya pengalaman nyata yang tidak pernah diajarkan di bangku kuliah. Mentor membimbing secara intensif dari nol hingga saya berani memimpin presentasi analisis pasar di hadapan direksi. Ini adalah lompatan karier terbaik saya.” "}
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-6 border-t border-on-secondary/20 relative z-10">
                  <div className="w-14 h-14 rounded-full overflow-hidden shadow-md bg-surface shrink-0 ring-2 ring-tertiary-fixed">
                    <img className="w-full h-full object-cover" data-alt="Portrait photo of a smiling confident Indonesian female university graduate student wearing a modest smart blazer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZvBYpyaR3GR2vS5wXe1kl529dSvzdj82r7-NgnACpgFXGeexRVDaQbV9q5wxx42HKKP1p8TNyYMRQrAdAPcBHw5Z4bFDXh7HfhLfkByWNwcqM6tFxL6v-DlUWW4LVJt3ekedEfxEg56tIEE32tdVx9VPN3cqbzxkBM7_xJysh3GhsTaTrfluAxbEp-SkwDh_n5ZEGA0bzGJ2nQkZNoW1PwNHNDRUQGflyoIk5eIdx" />
                  </div>
                  <div>
                    <h4 className="font-title-md text-title-md font-bold text-surface">
                      {"Nabila Sarah Puteri"}
                    </h4>
                    <p className="font-body-sm text-body-sm text-secondary-fixed">
                      {"Universitas Airlangga • Divisi Market Research (Kini Junior Analyst di EWF)"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 rounded-3xl bg-surface-container-lowest p-8 lg:p-10 shadow-md flex flex-col justify-between border border-outline-variant/30 relative overflow-hidden">
                <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-secondary-fixed/20 blur-xl pointer-events-none" />
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold uppercase tracking-wider shadow-xs">
                      {" Alumni PKL Siswa SMK "}
                    </span>
                    <span className="material-symbols-outlined text-outline-variant text-[32px]">
                      {"format_quote"}
                    </span>
                  </div>
                  <p className="font-body-lg text-body-lg text-on-surface mb-8 leading-relaxed italic">
                    {" “Awalnya saya gugup karena masih siswa SMK, tetapi para mentor di EWF menyambut sangat ramah dan sabar mengajarkan sistem administrasi korporat serta kedisiplinan kerja industri yang sesungguhnya.” "}
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-6 border-t border-surface-container">
                  <div className="w-12 h-12 rounded-full overflow-hidden shadow-xs bg-surface shrink-0 ring-2 ring-secondary-fixed">
                    <img className="w-full h-full object-cover" data-alt="Portrait photo of an ambitious young Indonesian male high school student smiling warmly in neat attire" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOpKv1DaiUgTMLP4bL2MZb9FZ7hyQ4eTgv5UwTFXhkw3I7HvGOOJ2rDGTITr6-E7EV58teeoMWRc85q9drapeAKacykYHWNddAVnWbfWr_iy3P7TVo0XiphVPQEmjxQCtVPJu3om6_WqCulRtZ3ykSIy8g02-gl0lpGPsCfaqOXuh11iyFYxx5xZe4ot0BJ0-nWt2li007HJnQ7LfNRSMyz8DFVgjQFCHr4n2mx85S" />
                  </div>
                  <div>
                    <h4 className="font-title-md text-title-md font-bold text-on-surface">
                      {"Rizky Pratama"}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {"SMKN 1 Surabaya • PKL Divisi Administrasi & Operasional"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="relative w-full py-24 lg:py-32 mx-auto overflow-hidden" id="faq">
          <div aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none opacity-50 -z-10">
            <svg className="w-full h-full min-w-[1200px]" fill="none" preserveAspectRatio="none" viewBox="0 0 1440 900" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="faqFullWavePrimary" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#8A4730" stopOpacity="0.85" />
                  <stop offset="25%" stopColor="#A85F46" stopOpacity="0.9" />
                  <stop offset="55%" stopColor="#E5C370" stopOpacity="0.85" />
                  <stop offset="80%" stopColor="#57633D" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#A85F46" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id="faqFullWaveSecondary" x1="100%" x2="0%" y1="100%" y2="0%">
                  <stop offset="0%" stopColor="#57633D" stopOpacity="0.8" />
                  <stop offset="30%" stopColor="#E5C370" stopOpacity="0.85" />
                  <stop offset="65%" stopColor="#A85F46" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#8A4730" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="faqFullWaveTertiary" x1="0%" x2="100%" y1="50%" y2="50%">
                  <stop offset="0%" stopColor="#E5C370" stopOpacity="0.75" />
                  <stop offset="40%" stopColor="#A85F46" stopOpacity="0.85" />
                  <stop offset="70%" stopColor="#C8764A" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#57633D" stopOpacity="0.75" />
                </linearGradient>
                <linearGradient id="faqAreaGradFill" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#A85F46" stopOpacity="0.12" />
                  <stop offset="50%" stopColor="#E5C370" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#FFF8F4" stopOpacity="0" />
                </linearGradient>
                <filter height="180%" id="faqWaveGlowFilter" width="180%" x="-40%" y="-40%">
                  <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="6" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path d="M -100 580 C 140 320, 360 840, 680 430 C 980 60, 1180 720, 1540 320 L 1540 900 L -100 900 Z" fill="url(#faqAreaGradFill)" />
              <path className="animate-wave-flow animate-wave-drift-1" d="M -100 580 C 140 320, 360 840, 680 430 C 980 60, 1180 720, 1540 320" filter="url(#faqWaveGlowFilter)" stroke="url(#faqFullWavePrimary)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6.5" />
              <path className="animate-wave-flow-reverse animate-wave-drift-2" d="M -120 380 C 160 740, 420 180, 760 620 C 1040 220, 1260 790, 1560 210" filter="url(#faqWaveGlowFilter)" stroke="url(#faqFullWaveSecondary)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" />
              <path className="animate-wave-flow animate-wave-drift-1" d="M -80 720 C 220 480, 480 820, 840 310 C 1120 740, 1340 250, 1560 480" opacity="0.65" stroke="url(#faqFullWaveTertiary)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5" />
            </svg>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full border border-primary/10 pointer-events-none -z-10 animate-pulse-glow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-dashed border-secondary/15 pointer-events-none -z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-primary-fixed/20 to-tertiary-fixed/20 blur-2xl pointer-events-none -z-10" />
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16 relative z-10 px-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high/90 border border-outline-variant/40 shadow-xs backdrop-blur-md mb-3">
              <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
              <span className="text-xs font-semibold tracking-wider uppercase text-primary font-mono">
                {"Pusat Informasi Lengkap"}
              </span>
            </div>
            <div className="relative mb-4 group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-fixed/40 via-tertiary-fixed/30 to-secondary-fixed/30 blur-md opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-surface-container-lowest/95 backdrop-blur-md border border-primary/20 shadow-md">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-container to-[#c8764a] text-on-primary flex items-center justify-center shadow-inner shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    {"quiz"}
                  </span>
                </div>
                <h2 className="font-display-xl text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface leading-tight">
                  {"Everything You "}
                  <span className="bg-gradient-to-r from-primary-container via-[#c8764a] to-tertiary bg-clip-text text-transparent">
                    {"Need to Know"}
                  </span>
                  {"."}
                </h2>
              </div>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto">
              {"Jawaban transparan atas pertanyaan yang paling sering diajukan mengenai seleksi magang dan peluang berkarier di PT Equityworld Futures."}
            </p>
          </div>
          <div className="space-y-4 relative z-10 max-w-5xl mx-auto px-6">
            <div className="faq-item rounded-2xl bg-surface-container-lowest/90 backdrop-blur-md shadow-xs overflow-hidden border border-outline-variant/30 transition-all duration-200">
              <button className="w-full p-6 text-left flex items-center justify-between gap-4 font-title-md text-title-md font-bold text-on-surface hover:text-primary transition-colors" data-faq-toggle="">
                <span>
                  {"Siapa saja yang dapat mengikuti program magang di GALERI MAGANG?"}
                </span>
                <span className="material-symbols-outlined text-[24px] text-outline transition-transform duration-200 icon-arrow">
                  {"expand_more"}
                </span>
              </button>
              <div className="faq-answer hidden px-6 pb-6 pt-1 font-body-md text-body-md text-on-surface-variant border-t border-surface-container">
                {" Program kami terbuka untuk "}
                <strong>
                  {"mahasiswa aktif perguruan tinggi"}
                </strong>
                {" (D3, D4, dan S1 dari semua jurusan) serta "}
                <strong>
                  {"siswa SMK aktif"}
                </strong>
                {" (jalur Praktik Kerja Lapangan / PKL). Selain itu, kami juga membuka lowongan khusus bagi "}
                <em>
                  {"fresh graduate"}
                </em>
                {" yang ingin langsung membangun karier profesional melalui program Management Trainee. "}
              </div>
            </div>
            <div className="faq-item rounded-2xl bg-surface-container-lowest/90 backdrop-blur-md shadow-xs overflow-hidden border border-outline-variant/30 transition-all duration-200">
              <button className="w-full p-6 text-left flex items-center justify-between gap-4 font-title-md text-title-md font-bold text-on-surface hover:text-primary transition-colors" data-faq-toggle="">
                <span>
                  {"Apakah ada pungutan biaya selama proses pendaftaran dan seleksi?"}
                </span>
                <span className="material-symbols-outlined text-[24px] text-outline transition-transform duration-200 icon-arrow">
                  {"expand_more"}
                </span>
              </button>
              <div className="faq-answer hidden px-6 pb-6 pt-1 font-body-md text-body-md text-on-surface-variant border-t border-surface-container">
                <strong>
                  {"Sama sekali tidak ada biaya (100% Gratis)."}
                </strong>
                {" PT Equityworld Futures dan GALERI MAGANG tidak pernah memungut biaya registrasi, biaya formulir, biaya tiket, maupun biaya akomodasi dalam bentuk apapun kepada peserta magang maupun pelamar kerja. "}
              </div>
            </div>
            <div className="faq-item rounded-2xl bg-surface-container-lowest/90 backdrop-blur-md shadow-xs overflow-hidden border border-outline-variant/30 transition-all duration-200">
              <button className="w-full p-6 text-left flex items-center justify-between gap-4 font-title-md text-title-md font-bold text-on-surface hover:text-primary transition-colors" data-faq-toggle="">
                <span>
                  {"Dokumen apa saja yang wajib disiapkan saat mendaftar?"}
                </span>
                <span className="material-symbols-outlined text-[24px] text-outline transition-transform duration-200 icon-arrow">
                  {"expand_more"}
                </span>
              </button>
              <div className="faq-answer hidden px-6 pb-6 pt-1 font-body-md text-body-md text-on-surface-variant border-t border-surface-container">
                {" Bagi "}
                <strong>
                  {"Mahasiswa"}
                </strong>
                {": Curriculum Vitae (CV) terbaru, Kartu Tanda Mahasiswa (KTM), Surat Pengantar Magang dari Fakultas/Jurusan, dan Transkrip Nilai Sementara."}
                <br />
                {" Bagi "}
                <strong>
                  {"Siswa SMK"}
                </strong>
                {": Surat Pengantar Permohonan PKL dari Sekolah, CV/Biodata Siswa, dan pasfoto terbaru."}
                <br />
                {" Bagi "}
                <strong>
                  {"Pelamar Kerja"}
                </strong>
                {": CV lengkap, Ijazah/SKL, dan Portofolio (jika ada). "}
              </div>
            </div>
            <div className="faq-item rounded-2xl bg-surface-container-lowest/90 backdrop-blur-md shadow-xs overflow-hidden border border-outline-variant/30 transition-all duration-200">
              <button className="w-full p-6 text-left flex items-center justify-between gap-4 font-title-md text-title-md font-bold text-on-surface hover:text-primary transition-colors" data-faq-toggle="">
                <span>
                  {"Berapa lama durasi program magang berlangsung?"}
                </span>
                <span className="material-symbols-outlined text-[24px] text-outline transition-transform duration-200 icon-arrow">
                  {"expand_more"}
                </span>
              </button>
              <div className="faq-answer hidden px-6 pb-6 pt-1 font-body-md text-body-md text-on-surface-variant border-t border-surface-container">
                {" Durasi standar berkisar antara "}
                <strong>
                  {"3 bulan hingga 6 bulan"}
                </strong>
                {". Durasi ini dapat disesuaikan secara fleksibel sesuai dengan bobot konversi SKS kurikulum kampus Anda (MBKM) atau ketentuan kurikulum PKL dari SMK yang bersangkutan. "}
              </div>
            </div>
            <div className="faq-item rounded-2xl bg-surface-container-lowest/90 backdrop-blur-md shadow-xs overflow-hidden border border-outline-variant/30 transition-all duration-200">
              <button className="w-full p-6 text-left flex items-center justify-between gap-4 font-title-md text-title-md font-bold text-on-surface hover:text-primary transition-colors" data-faq-toggle="">
                <span>
                  {"Apakah peserta magang berpeluang diangkat menjadi karyawan tetap?"}
                </span>
                <span className="material-symbols-outlined text-[24px] text-outline transition-transform duration-200 icon-arrow">
                  {"expand_more"}
                </span>
              </button>
              <div className="faq-answer hidden px-6 pb-6 pt-1 font-body-md text-body-md text-on-surface-variant border-t border-surface-container">
                <strong>
                  {"Ya, tentu saja."}
                </strong>
                {" Kami memiliki skema "}
                <em>
                  {"Direct Recruitment Pathway"}
                </em>
                {" di mana peserta magang dengan evaluasi kepemimpinan dan kinerja yang istimewa akan diprioritaskan untuk langsung direkrut ke dalam program Management Trainee atau posisi staf profesional tetap setelah masa studi selesai. "}
              </div>
            </div>
          </div>
        </section>
        <section className="relative w-full pt-10 pb-16 lg:pt-12 lg:pb-20 bg-surface px-6 lg:px-12 overflow-hidden">
          <div className="max-w-6xl mx-auto relative">
            <div className="gm-keep relative w-full rounded-3xl bg-inverse-surface text-inverse-on-surface py-20 lg:py-24 px-6 lg:px-12 overflow-hidden shadow-2xl border border-white/10">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-primary-container/30 via-tertiary/20 to-secondary/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
              <div className="absolute bottom-12 right-1/4 text-secondary-fixed/20 pointer-events-none animate-float-reverse">
                <span className="material-symbols-outlined text-4xl">
                  {"auto_awesome"}
                </span>
              </div>
              <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-highest/20 text-primary-fixed font-label-sm text-label-sm uppercase tracking-widest font-bold mb-6 border border-white/10 backdrop-blur-md">
                  <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">
                    {"verified"}
                  </span>
                  <span>
                    {"GALERI MAGANG • PT EQUITYWORLD FUTURES"}
                  </span>
                </div>
                <h2 className="font-display-xl text-headline-lg lg:text-display-xl font-extrabold text-inverse-on-surface tracking-tight leading-tight mb-6">
                  {"YOUR FUTURE IS A STORY"}
                  <br />
                  <span className="bg-gradient-to-r from-primary-fixed via-tertiary-fixed to-secondary-fixed bg-clip-text text-transparent">
                    {"WAITING TO BE WRITTEN."}
                  </span>
                </h2>
                <p className="font-body-lg text-body-lg text-surface-container-highest max-w-2xl mb-12 leading-relaxed">
                  {"Ambil langkah pertamamu hari ini. Temukan pengalaman nyata, kembangkan potensi terbaikmu, dan buka gerbang karier gemilang bersama para profesional berjangka terdepan di Indonesia."}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-5">
                  <a className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-primary-container text-on-primary font-label-md text-title-md tracking-wider font-bold shadow-2xl hover:bg-primary hover:-translate-y-1 transition-all duration-300 group" href="https://wa.me/6289673014646?text=Halo%20Admin%20GALERI%20MAGANG,%20saya%20siap%20mendaftar%20sekarang!" target="_blank">
                    <span>
                      {"MULAI PERJALANANMU SEKARANG"}
                    </span>
                    <span className="material-symbols-outlined text-[24px] transition-transform duration-300 group-hover:translate-x-1.5">
                      {"trending_flat"}
                    </span>
                  </a>
                </div>
                <p className="font-label-sm text-label-sm uppercase tracking-wider text-outline-variant mt-8 font-semibold">
                  {"Tanpa Biaya Registrasi • Kuota Terbatas Setiap Gelombang"}
                </p>
              </div>
            </div>
          </div>
        </section>
        <div className="gm-keep hidden fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-xs flex items-center justify-center p-6" id="modal-mahasiswa">
          <div className="bg-surface rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-outline-variant/30">
            <button className="absolute top-6 right-6 text-on-surface-variant hover:text-on-surface" data-modal-close="modal-mahasiswa">
              <span className="material-symbols-outlined text-2xl">
                {"close"}
              </span>
            </button>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">
              {"Silabus Magang MBKM"}
            </span>
            <h3 className="font-title-md text-headline-sm font-bold text-on-surface mt-1 mb-4">
              {"Kurikulum Mahasiswa"}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
              {" Dirancang 16 minggu mencakup: Dasar Pasar Derivatif & Komoditi Berjangka, Praktik Analisis Fundamental & Teknikal, Manajemen Risiko Finansial, serta Proyek Akhir Penyusunan Advisory Brief. "}
            </p>
            <a className="w-full inline-flex items-center justify-center py-3.5 rounded-full bg-primary-container text-on-primary font-label-md text-label-md font-bold hover:bg-primary transition-colors shadow-md" href="https://wa.me/6289673014646?text=Halo,%20saya%20ingin%20unduh%20Silabus%20Lengkap%20Mahasiswa" target="_blank">
              {" Unduh Dokumen Silabus PDF "}
            </a>
          </div>
        </div>
        <div className="gm-keep hidden fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-xs flex items-center justify-center p-6" id="modal-smk">
          <div className="bg-surface rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-outline-variant/30">
            <button className="absolute top-6 right-6 text-on-surface-variant hover:text-on-surface" data-modal-close="modal-smk">
              <span className="material-symbols-outlined text-2xl">
                {"close"}
              </span>
            </button>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
              {"Panduan PKL SMK"}
            </span>
            <h3 className="font-title-md text-headline-sm font-bold text-on-surface mt-1 mb-4">
              {"Ketentuan Prakerin Siswa"}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
              {" Menerima siswa jurusan Manajemen Perkantoran, Akuntansi, Rekayasa Perangkat Lunak, dan Pemasaran. Format evaluasi disediakan untuk guru pendamping sekolah dengan sertifikat berstandar industri. "}
            </p>
            <a className="w-full inline-flex items-center justify-center py-3.5 rounded-full bg-secondary text-on-secondary font-label-md text-label-md font-bold hover:bg-on-secondary-fixed-variant transition-colors shadow-md" href="https://wa.me/6289673014646?text=Halo,%20saya%20guru/siswa%20ingin%20konsultasi%20jalur%20PKL%20SMK" target="_blank">
              {" Konsultasi Jalur PKL SMK "}
            </a>
          </div>
        </div>
        <div className="gm-keep hidden fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-xs flex items-center justify-center p-6" id="modal-mt">
          <div className="bg-surface rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-outline-variant/30">
            <button className="absolute top-6 right-6 text-on-surface-variant hover:text-on-surface" data-modal-close="modal-mt">
              <span className="material-symbols-outlined text-2xl">
                {"close"}
              </span>
            </button>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-container font-bold">
              {"Kualifikasi Lengkap"}
            </span>
            <h3 className="font-title-md text-headline-sm font-bold text-on-surface mt-1 mb-4">
              {"Management Trainee 2026"}
            </h3>
            <div className="space-y-3 font-body-sm text-body-sm text-on-surface-variant mb-6">
              <p>
                {"• Usia maksimal 27 tahun saat mendaftar."}
              </p>
              <p>
                {"• Lulusan S1 semua jurusan (diutamakan Ekonomi, Bisnis, Komunikasi, Teknik)."}
              </p>
              <p>
                {"• Siap ditempatkan penuh waktu di kantor Surabaya."}
              </p>
              <p>
                {"• Berpeluang mencapai jenjang Manajerial dalam kurun 18 bulan."}
              </p>
            </div>
            <a className="w-full inline-flex items-center justify-center py-3.5 rounded-full bg-primary-container text-on-primary font-label-md text-label-md font-bold hover:bg-primary transition-colors shadow-md" href="https://wa.me/6289673014646?text=Halo,%20saya%20ingin%20mengirimkan%20CV%20untuk%20Management%20Trainee%202026" target="_blank">
              {" Kirim Berkas Lamaran (CV) "}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
