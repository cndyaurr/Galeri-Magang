
"use client";

import { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Moon,
  Sun,
  TrendingUp,
  Award,
  Stars,
  Verified,
  Menu,
  X,
} from "lucide-react";

const photos = [
  {
    id: 0,
    src: "https://lh3.googleusercontent.com/aida/ALJJyrCOl5jYl9QyAhIo06UOQyi2L25tZZL1Gw8vq0gM-zfiThwBOcnjTiUPEsGrMFHHwYytcpi0c8LHIcfjfCLGiP0a4JKA_JWXdyfNS9xW3ps6jB0NYTE7OKb-omENAXF_hI6rk4Hu0y5qCCrb6_iEXvUmLHFQK8ewfv5OJERvYs8bTUsq_NtVntpHkmLCUEBqdg6Fs8a9qaYCZDje2VKI41-CF3B9kTJzE8Gp8iQsW3CM",
    alt: "Praktikum administrasi dan data siswa SMK EWF",
    label: "Praktik Kejuruan Riil",
    title: "Lab Administrasi & Sistem Finansial",
    badge: "SMK PKL",
    position: "photo-top",
  },
  {
    id: 1,
    src: "https://lh3.googleusercontent.com/aida/ALJJyrDCoDdMm4Hm7Z-RI9BwvsejF0Na_stqkpbw-bx5m9eZWppJcE5jgtAW_jt4PBEqvIQ3jcbjWucwsfCkztVXemH0q-2V4kgUnc8zWKusATL84QNYPROydeAOlW5uGNqSMXGGYzQgQi2TK-qA7GkK6Fb2kUUF01k0m4JV9qeDgFPn8EkLSHt33iVOnie1U2C_S2bHFCj2W3jW68q18tzMmfBDzd-p9YYuoSQHVss7VEel8Q",
    alt: "Brainstorming dan market research mentorship",
    label: "Kolaborasi Tim Riset",
    title: "Inkubasi Analisis & Portofolio Derivatif",
    badge: "Team Collab",
    position: "photo-bottom",
  },
  {
    id: 2,
    src: "https://lh3.googleusercontent.com/aida/ALJJyrDRGGwVcR0l8qEZ63UfjQDR-lzu8K_Die1ibRZQhz8S5dTHyaTiHD1QCRZpnPnzxj1erIG_ajwzDVmS1q2-QoafuL9TkdJMpM-iImNQQT7ullnF3dV4ce7IJOobAU8nHMcV11YZpySY2V__l_TG8ztdtg6vqjm8hCIWT6E76orTzhV2-VAJ_2UjGemd4uUlZGFHv9Crh5NzUD9EBqvgYRzDpJmupENYO38g-IHjaRVr",
    alt: "Mahasiswa dan mentor EWF Surabaya",
    label: "Eksklusif Surabaya",
    title: "Kolaborasi & Bimbingan Terstruktur 1-on-1",
    badge: "Galeri Magang 2026",
    position: "photo-main",
  },
];

function TradingWaves() {
  return (
    <svg
      className="original-trading-waves"
      viewBox="0 0 1440 820"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroWaveGradientTerracotta" x1="0%" x2="100%" y1="100%" y2="0%">
          <stop offset="0%" stopColor="#A85F46" stopOpacity=".75" />
          <stop offset="35%" stopColor="#E5C370" stopOpacity=".8" />
          <stop offset="70%" stopColor="#8A4730" stopOpacity=".75" />
          <stop offset="100%" stopColor="#57633D" stopOpacity=".7" />
        </linearGradient>

        <linearGradient id="heroWaveGradientOlive" x1="100%" x2="0%" y1="30%" y2="70%">
          <stop offset="0%" stopColor="#57633D" stopOpacity=".7" />
          <stop offset="45%" stopColor="#9DA47B" stopOpacity=".65" />
          <stop offset="100%" stopColor="#E5C370" stopOpacity=".75" />
        </linearGradient>

        <linearGradient id="heroWaveGradientGold" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#E5C370" stopOpacity=".7" />
          <stop offset="50%" stopColor="#C8764A" stopOpacity=".65" />
          <stop offset="100%" stopColor="#8A4730" stopOpacity=".7" />
        </linearGradient>

        <linearGradient id="heroAreaFillTerracotta" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#A85F46" stopOpacity=".18" />
          <stop offset="60%" stopColor="#E5C370" stopOpacity=".07" />
          <stop offset="100%" stopColor="#fff8f4" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="heroAreaFillSecondary" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#57633D" stopOpacity=".15" />
          <stop offset="100%" stopColor="#fff8f4" stopOpacity="0" />
        </linearGradient>

        <filter id="heroTradingGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="nodeGlowFilter" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <path id="flowWavePathPrimary" d="M-100 590 C160 670 350 400 690 490 C970 570 1150 280 1540 310" />
        <path id="flowWavePathSecondary" d="M-80 430 C210 260 480 550 830 340 C1100 160 1290 420 1560 210" />
        <path id="flowWavePathGold" d="M-120 280 C150 140 390 360 640 210 C890 60 1120 290 1370 120 C1480 50 1560 110 1620 90" />
      </defs>

      <path
        d="M-80 580 C180 660 360 410 680 490 C960 560 1140 290 1520 320 L1520 820 L-80 820 Z"
        fill="url(#heroAreaFillTerracotta)"
      />

      <path
        d="M-60 430 C220 270 480 540 820 340 C1110 170 1290 420 1560 210 L1560 820 L-60 820 Z"
        fill="url(#heroAreaFillSecondary)"
      />

      <path
        className="original-wave-primary"
        d="M-100 590 C160 670 350 400 690 490 C970 570 1150 280 1540 310"
        filter="url(#heroTradingGlow)"
        opacity=".75"
        stroke="url(#heroWaveGradientTerracotta)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      <path
        className="original-wave-secondary"
        d="M-80 430 C210 260 480 550 830 340 C1100 160 1290 420 1560 210"
        filter="url(#heroTradingGlow)"
        opacity=".65"
        stroke="url(#heroWaveGradientOlive)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        className="original-wave-gold"
        d="M-120 280 C150 140 390 360 640 210 C890 60 1120 290 1370 120 C1480 50 1560 110 1620 90"
        opacity=".55"
        stroke="url(#heroWaveGradientGold)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      <g filter="url(#nodeGlowFilter)">
        <circle r="8" fill="#E5C370" stroke="#8A4730" strokeWidth="3">
          <animateMotion dur="18s" repeatCount="indefinite" rotate="auto">
            <mpath href="#flowWavePathPrimary" />
          </animateMotion>
        </circle>

        <circle r="9" fill="#FFF8F4" stroke="#A85F46" strokeWidth="3.5">
          <animateMotion dur="18s" begin="-6s" repeatCount="indefinite" rotate="auto">
            <mpath href="#flowWavePathPrimary" />
          </animateMotion>
        </circle>

        <circle r="7" fill="#FFDBD0" stroke="#8A4730" strokeWidth="2.5">
          <animateMotion dur="18s" begin="-12s" repeatCount="indefinite" rotate="auto">
            <mpath href="#flowWavePathPrimary" />
          </animateMotion>
        </circle>

        <circle r="8.5" fill="#D8E5B5" stroke="#57633D" strokeWidth="3">
          <animateMotion dur="22s" repeatCount="indefinite" rotate="auto">
            <mpath href="#flowWavePathSecondary" />
          </animateMotion>
        </circle>

        <circle r="7.5" fill="#FFF8F4" stroke="#57633D" strokeWidth="2.5">
          <animateMotion dur="22s" begin="-11s" repeatCount="indefinite" rotate="auto">
            <mpath href="#flowWavePathSecondary" />
          </animateMotion>
        </circle>

        <circle r="6.5" fill="#E5C370" stroke="#70570C" strokeWidth="2">
          <animateMotion dur="20s" begin="-4s" repeatCount="indefinite" rotate="auto">
            <mpath href="#flowWavePathGold" />
          </animateMotion>
        </circle>
      </g>
    </svg>
  );
}

function PhotoCard({
  photo,
  active,
  onClick,
}: {
  photo: (typeof photos)[number];
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Tampilkan ${photo.title}`}
      aria-pressed={active}
      className={`editorial-photo ${photo.position} ${active ? "photo-active" : ""}`}
    >
      <div className="editorial-photo-inner">
        <img src={photo.src} alt={photo.alt} />

        <div className="photo-caption">
          {photo.id === 2 && (
            <div className="photo-exclusive">
              <span />
              {photo.label}
            </div>
          )}
          {photo.id !== 2 && (
            <span className="photo-label">{photo.label}</span>
          )}
          <h3>{photo.title}</h3>
          {photo.id === 2 && (
            <p>
              Pendampingan intensif dari mentor industri pasar finansial
              berjangka.
            </p>
          )}
        </div>

        <span className={`photo-badge photo-badge-${photo.id}`}>
          {photo.id === 0 && <Verified size={13} />}
          {photo.id === 1 && <Stars size={13} />}
          {photo.id === 2 && <Stars size={15} />}
          {photo.badge}
        </span>
      </div>
    </button>
  );
}

function EditorialShowcase() {
  const [activeCard, setActiveCard] = useState(2);

  return (
    <div className="editorial-showcase">
      <div className="showcase-orbit" />
      <div className="showcase-orbit showcase-orbit-second" />
      <div className="showcase-glow" />

      {photos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          active={activeCard === photo.id}
          onClick={() => setActiveCard(photo.id)}
        />
      ))}

      <div className="floating-info floating-career">
        <div className="floating-icon">
          <TrendingUp size={23} />
        </div>
        <div>
          <span>CAREER ACCELERATOR</span>
          <strong>EWF Ecosystem</strong>
        </div>
      </div>

      <div className="floating-info floating-batch">
        <span className="floating-status" />
        <div>
          <strong>Batch 2026 Terbuka</strong>
          <span>100% Mentorship Hands-on</span>
        </div>
      </div>

      <div className="floating-info floating-certificate">
        <div className="certificate-icon">
          <Award size={17} />
        </div>
        <strong>Sertifikasi Industri</strong>
      </div>
    </div>
  );
}

function Navbar({
  dark,
  setDark,
}: {
  dark: boolean;
  setDark: (value: boolean) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="original-header">
      <div className="original-navbar">
        <a href="#beranda" className="original-brand">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrD1qLo0_NVFjoMTmAsuN8_aWKO2ZzeHruUILzC87J8ouociFiTOp9rrlplKXE2aT19FzvnwjppR7pDB-sPDDrNbC7HY4ySDAKAQpPzWbzsSbD9P-Kc7Af8ERKjvkwUCKln4pLoTKAJZhWmdLKKRi7oP1-Vg9nZqW_A_UoZPFhfpE-UV9oJ63E4BLxxUsOnuIEqBffOzk6tQSHXXAhYuoQEnJgg_Ert9LUubCwmnJlQHLxtjiBuspsbb53j2"
            alt="Logo Galeri Magang"
          />
          <span>
            <strong>GALERI MAGANG</strong>
            <small>PT EQUITYWORLD FUTURES</small>
          </span>
        </a>

        <nav className={`original-menu ${menuOpen ? "menu-open" : ""}`}>
          <a className="menu-active" href="#beranda" onClick={() => setMenuOpen(false)}>Beranda</a>
          <a href="#tentang-kami" onClick={() => setMenuOpen(false)}>Tentang</a>
          <a href="#program-magang" onClick={() => setMenuOpen(false)}>Program</a>
          <a href="#galeri" onClick={() => setMenuOpen(false)}>Event</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
        </nav>

        <div className="original-account">
          <button
            type="button"
            className="original-theme-button"
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <a href="/login" className="original-login">Masuk</a>
          <a href="/register" className="original-register">Daftar</a>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Buka menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <main id="beranda" className="original-main">
      <section className="original-hero">
        <TradingWaves />

        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-orb hero-orb-three" />

        <svg
          className="botanical-lines"
          viewBox="0 0 1200 800"
          fill="none"
          aria-hidden="true"
        >
          <path d="M-100 650 C250 550 450 750 700 500 C950 250 1050 150 1300 100" />
          <path d="M100 750 C350 700 600 450 850 350 C1050 270 1150 150 1250 -50" />
          <circle cx="700" cy="500" r="5" />
          <circle cx="850" cy="350" r="6" />
        </svg>

        <div className="original-hero-grid">
          <section className="original-copy">
            <h1>
              YOUR JOURNEY.
              <br />
              YOUR{" "}
              <span className="original-growth">GROWTH</span>.
              <br />
              YOUR FUTURE.
            </h1>

            <p className="original-description">
              Mulai perjalanan profesionalmu dengan menemukan kesempatan
              magang, serta peluang karier akseleratif untuk mengembangkan
              kemampuan dan jam terbang di lanskap finansial modern.
            </p>

            <div className="original-cta">
              <a href="#program-magang" className="original-primary-cta">
                JELAJAHI PROGRAM MAGANG
                <ArrowRight size={20} />
              </a>

              <a href="#lowongan-kerja" className="original-secondary-cta">
                <BriefcaseBusiness size={19} />
                Lihat Lowongan Kerja
              </a>
            </div>

            <div className="original-stats">
              <div className="original-stat">
                <strong>1,500+</strong>
                <span>ALUMNI MAGANG</span>
              </div>
              <div className="original-stat">
                <strong>98%</strong>
                <span>KEPUASAN MENTORING</span>
              </div>
              <div className="original-stat">
                <strong>50+</strong>
                <span>JALUR KARIER RIIL</span>
              </div>
              <div className="original-stat">
                <strong>100%</strong>
                <span>SERTIFIKASI RESMI</span>
              </div>
            </div>
          </section>

          <EditorialShowcase />
        </div>
      </section>

      <section id="tentang-kami" className="about-section">
        <div className="program-wave-layer about-wave-layer" aria-hidden="true">
          <svg viewBox="0 0 1440 700" preserveAspectRatio="none">
            <defs>
              <linearGradient id="aboutWaveGrad1" x1="0%" y1="30%" x2="100%" y2="70%">
                <stop offset="0%" stopColor="#ffb59d" stopOpacity=".6" />
                <stop offset="40%" stopColor="#ffdf96" stopOpacity=".65" />
                <stop offset="75%" stopColor="#dbe8b8" stopOpacity=".6" />
                <stop offset="100%" stopColor="#ffb59d" stopOpacity=".6" />
              </linearGradient>
              <linearGradient id="aboutWaveGrad2" x1="100%" y1="50%" x2="0%" y2="50%">
                <stop offset="0%" stopColor="#dbe8b8" stopOpacity=".5" />
                <stop offset="50%" stopColor="#ffdf96" stopOpacity=".55" />
                <stop offset="100%" stopColor="#ffb59d" stopOpacity=".5" />
              </linearGradient>
              <linearGradient id="aboutWaveGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffdf96" stopOpacity=".5" />
                <stop offset="60%" stopColor="#ffb59d" stopOpacity=".45" />
                <stop offset="100%" stopColor="#dbe8b8" stopOpacity=".5" />
              </linearGradient>
              <filter id="aboutWaveGlow">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path className="animate-wave-drift-1"
              d="M -100 350 C 20 320 140 320 260 350 S 500 380 620 350 S 860 320 980 350 S 1220 380 1340 350 S 1580 320 1700 350"
              stroke="url(#aboutWaveGrad1)" strokeWidth="5.5"
              strokeLinecap="round" fill="none" opacity=".48" />
            <path className="animate-wave-drift-2"
              d="M -100 430 C 20 405 140 405 260 430 S 500 455 620 430 S 860 405 980 430 S 1220 455 1340 430 S 1580 405 1700 430"
              stroke="url(#aboutWaveGrad2)" strokeWidth="5"
              strokeLinecap="round" fill="none" opacity=".38" />
            <path className="animate-wave-drift-1"
              d="M -100 270 C 20 250 140 250 260 270 S 500 290 620 270 S 860 250 980 270 S 1220 290 1340 270 S 1580 250 1700 270"
              stroke="url(#aboutWaveGrad3)" strokeWidth="5.5"
              strokeLinecap="round" fill="none" opacity=".42" />
          </svg>
        </div>

        <div className="about-container">
          <div className="about-photo-column">
            <div className="about-photo-card">
              <div className="about-photo-wrap">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmrKRpovZZ1qdaapibdYRxGAKqSBqtn0WqnCmNKpe2iHTRcs0fXqhj5ZwAzuCeKo-eVMazxGqY77QSfIsB5qzo8mDQD3EKDwQTieKpb7_7sOTxEocgJx7d3bEEXvKTqejgeQtte5aXIZCp7FpIZIgM4G7K_0x1mnMmdJgKBXRkGBajoRvJWAcyhgbMCPapK6ofLdNsh5s9P6hQCMRjcbqk--89Ng7UYiBOgKUup4ra"
                  alt="Peserta magang berdiskusi dengan mentor di kantor"
                />
                <span className="about-photo-tag">Budaya Edukatif &amp; Suportif</span>
              </div>
              <div className="about-photo-caption">
                <div>
                  <span>Pusat Inkubasi Finansial</span>
                  <h3>Equityworld Futures Surabaya</h3>
                </div>
                <Verified size={30} />
              </div>
            </div>
          </div>

          <div className="about-content">
            <span className="about-eyebrow">NILAI KEUNGGULAN</span>
            <h2>
              Why <span>Galeri Magang</span>?
            </h2>

            <div className="about-features">
              <article className="about-feature">
                <div className="about-feature-icon terracotta">
                  <Stars size={23} />
                </div>
                <h3>Mentor Berpengalaman</h3>
                <p>Dibimbing langsung oleh praktisi industri di bidangnya masing-masing.</p>
              </article>

              <article className="about-feature">
                <div className="about-feature-icon olive">
                  <BriefcaseBusiness size={23} />
                </div>
                <h3>Pelatihan Terstruktur</h3>
                <p>Kurikulum jelas dari onboarding sampai proyek akhir.</p>
              </article>

              <article className="about-feature">
                <div className="about-feature-icon gold">
                  <Award size={23} />
                </div>
                <h3>Sertifikat &amp; Portofolio</h3>
                <p>Bawa pulang bukti pengalaman nyata untuk CV kamu.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="program-magang" className="program-section">
        <div className="program-wave-layer" aria-hidden="true">
          <svg viewBox="0 0 1440 700" preserveAspectRatio="none">
            <defs>
              <linearGradient id="programWaveGrad1" x1="0%" y1="30%" x2="100%" y2="70%">
                <stop offset="0%" stopColor="#ffb59d" stopOpacity=".6" />
                <stop offset="40%" stopColor="#ffdf96" stopOpacity=".65" />
                <stop offset="75%" stopColor="#dbe8b8" stopOpacity=".6" />
                <stop offset="100%" stopColor="#ffb59d" stopOpacity=".6" />
              </linearGradient>
              <linearGradient id="programWaveGrad2" x1="100%" y1="50%" x2="0%" y2="50%">
                <stop offset="0%" stopColor="#dbe8b8" stopOpacity=".5" />
                <stop offset="50%" stopColor="#ffdf96" stopOpacity=".55" />
                <stop offset="100%" stopColor="#ffb59d" stopOpacity=".5" />
              </linearGradient>
              <linearGradient id="programWaveGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffdf96" stopOpacity=".5" />
                <stop offset="60%" stopColor="#ffb59d" stopOpacity=".45" />
                <stop offset="100%" stopColor="#dbe8b8" stopOpacity=".5" />
              </linearGradient>
              <filter id="programWaveGlow">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path className="animate-wave-drift-1"
              d="M -100 350 C 20 320 140 320 260 350 S 500 380 620 350 S 860 320 980 350 S 1220 380 1340 350 S 1580 320 1700 350"
              stroke="url(#programWaveGrad1)" strokeWidth="5.5"
              strokeLinecap="round" opacity=".35" filter="url(#programWaveGlow)" />

            <path className="animate-wave-drift-2"
              d="M -100 430 C 20 405 140 405 260 430 S 500 455 620 430 S 860 405 980 430 S 1220 455 1340 430 S 1580 405 1700 430"
              stroke="url(#programWaveGrad2)" strokeWidth="5"
              strokeLinecap="round" fill="none" opacity=".38" />

            <path className="animate-wave-drift-1"
              d="M -100 270 C 20 250 140 250 260 270 S 500 290 620 270 S 860 250 980 270 S 1220 290 1340 270 S 1580 250 1700 270"
              stroke="url(#programWaveGrad3)" strokeWidth="5.5"
              strokeLinecap="round" fill="none" opacity=".42" />
          </svg>
        </div>
        <div className="program-ambient program-ambient-left" aria-hidden="true" />
        <div className="program-ambient program-ambient-right" aria-hidden="true" />

        <div className="program-heading">
          <div className="program-heading-main">
            <span className="program-eyebrow">PROGRAM PILIHAN</span>
            <h2>
              Explore Your <span>Opportunities</span>.
            </h2>
            <p>
              Galeri Magang menyediakan dua jalur utama untuk akselerasi masa
              depanmu: Program Magang Mandiri untuk mengasah kompetensi praktis,
              dan Peluang Lowongan Kerja Profesional di PT Equityworld Futures.
            </p>
          </div>
          <div className="program-status">
            <span>Status Penerimaan:</span>
            <strong>Terbuka Sepanjang Tahun</strong>
          </div>
        </div>

        <div className="program-track-grid">
          <article className="program-track-card internship-track">
            <div className="program-track-top">
              <span className="program-track-label">
                MAGANG MANDIRI (MAHASISWA &amp; SMK)
              </span>
              <span className="program-track-number">01 / DUAL TRACK</span>
            </div>

            <div className="program-image-wrap">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrB8UPthiaqisFhrJpZtJdPFfU0_zE_NjxWbczssq2kg2byCTrxDOV5Ul33_S2UfC7r_6E6gXDwM9v4_pFqM0dJ3g3diou0HYikzxvzRnXcxKNKfMp3dfG__cn3XdqemN_7TeTrL_rIOoWN-u2oC4yQH4aP9T48K5YhSuw-T0N_N7YtnBQjwFhLSK9tOLupiNzrqSicrpcAAPfRjqOy7-cS7dpNVq8EyYb6jqG6Rm9rN"
                alt="Program Magang Mandiri Galeri Magang"
              />
              <span>Fleksibilitas Durasi: 3 - 6 Bulan</span>
            </div>

            <h3>Program Magang Mandiri</h3>
            <p className="program-card-description">
              Program magang praktis yang dirancang bagi mahasiswa perguruan
              tinggi dan siswa SMK untuk mendapatkan pendampingan intensif,
              pengalaman industri riil, dan portofolio profesional siap kerja.
            </p>

            <div className="program-card-actions">
              <a href="#daftar" className="program-primary-button">
                Daftar Magang Mandiri
              </a>
              <a href="#daftar" className="program-secondary-button">
                Detail Magang
              </a>
            </div>
          </article>

          <article className="program-track-card career-track">
            <div className="program-track-top">
              <span className="program-track-label">
                KARIER PROFESIONAL (FULL-TIME)
              </span>
              <span className="program-track-number">02 / DUAL TRACK</span>
            </div>

            <div className="program-image-wrap">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrBEPb3ebA0bsupt_yxYGfcdl6yAxDCt-Mzx5P5E4xtBfQvLFqj2myeH_k-n_sw6tevamrGvq3gg7S3QyO6G236oKpWRK70NPQKXS_Gqyo89svsAmSX6MuKYmXcKn6JT26tKX8Wb02nHEiAXSgwqSCXXjguudEssYAR_Bifq7flOYsV5E6KYs4xTxlUJOZwHo_aS8Pmj7WnXQZbvqEf6NRfORGurZhnMUUoBihi6w7fJ"
                alt="Peluang Karier dan Lowongan Kerja EWF"
              />
              <span>Full-time &amp; Fast-Track MT</span>
            </div>

            <h3>Lowongan Kerja Profesional</h3>
            <p className="program-card-description">
              Peluang karier akseleratif bagi fresh graduate dan talenta muda
              berpengalaman untuk berkarya secara permanen di institusi finansial
              dan komoditi berjangka bergengsi di Indonesia.
            </p>

            <div className="program-card-actions">
              <a href="#lowongan-kerja" className="program-primary-button">
                Lihat Lowongan Kerja
              </a>
              <a href="#lowongan-kerja" className="program-secondary-button">
                Panduan Karier
              </a>
            </div>
          </article>
        </div>
      </section>

      <section id="galeri" className="next-section">
        <span>OUR STORIES</span>
        <h2>Experiences worth sharing.</h2>
      </section>

      <section id="faq" className="next-section">
        <span>FAQ</span>
        <h2>Frequently asked questions.</h2>
      </section>
    </main>
  );
}

export default function Home() {
  const [dark, setDark] = useState(false);

  return (
    <div className={`original-site ${dark ? "original-dark" : ""}`}>
      <Navbar dark={dark} setDark={setDark} />
      <Hero />
    </div>
  );
}
