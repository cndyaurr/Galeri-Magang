
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type FilterType = "all" | "magang" | "loker";
type RequirementType = "magang" | "loker";

const requirements = {
  magang: [
    {
      title: "Pelajar SMK/SMA dan Mahasiswa/i aktif",
      description: "Tidak ada ketentuan semester",
    },
    {
      title: "Mengisi Formulir Pendaftaran",
      description: "Mengunggah dokumen persyaratan",
    },
    {
      title: "Softcopy KK, KTP, dan Ijazah Terakhir",
      description: "Mengunggah dokumen identitas",
    },
    {
      title: "CV / Curriculum Vitae",
      description: "Format PDF, maksimal 2MB",
    },
    {
      title: "Surat Pengantar",
      description: "Dari pihak kampus / fakultas",
    },
    {
      title: "Pas Foto 4x6",
      description: "Foto formal background merah",
    },
  ],
  loker: [
    {
      title: "Lulusan SMA/SMK, D3, atau S1/D4",
      description: "Terbuka untuk fresh graduate dan berpengalaman",
    },
    {
      title: "Mengisi Formulir Lamaran Kerja",
      description: "Mengunggah dokumen persyaratan",
    },
    {
      title: "Softcopy KTP, KK, dan Ijazah Terakhir",
      description: "Mengunggah dokumen identitas",
    },
    {
      title: "CV / Curriculum Vitae & Portofolio",
      description: "Format PDF, maksimal 2MB",
    },
    {
      title: "Surat Lamaran Kerja",
      description: "Ditujukan ke posisi yang dilamar",
    },
    {
      title: "Pas Foto 4x6",
      description: "Foto formal background merah",
    },
  ],
};

const opportunities = [
  {
    category: "magang",
    badge: "Baru • Magang",
    duration: "3 Bulan • Onsite",
    title: "Sistem Informasi",
    description:
      "Belajar analisis dan pengembangan sistem informasi bersama tim mentor berpengalaman.",
  },
  {
    category: "magang",
    badge: "Magang",
    duration: "4 Bulan • Onsite",
    title: "Teknik Informatika",
    description:
      "Terlibat langsung membangun dan memelihara aplikasi web menggunakan Laravel.",
  },
  {
    category: "magang",
    badge: "Populer • Magang",
    duration: "3 Bulan • Onsite",
    title: "Digital Marketing",
    description:
      "Kelola strategi konten dan kampanye digital untuk berbagai produk perusahaan secara profesional.",
  },
  {
    category: "loker",
    badge: "Loker Full-Time",
    duration: "Full-Time • Onsite",
    title: "Junior Laravel Developer",
    description:
      "Membangun dan memelihara aplikasi web berskala produksi bersama tim engineering inti.",
  },
  {
    category: "loker",
    badge: "Loker Full-Time",
    duration: "Full-Time • Hybrid",
    title: "UI/UX Designer",
    description:
      "Merancang pengalaman pengguna dan antarmuka produk digital dari riset hingga handoff.",
  },
  {
    category: "loker",
    badge: "Loker Kontrak",
    duration: "Kontrak • Onsite",
    title: "Social Media & Content Specialist",
    description:
      "Mengelola strategi kampanye digital, copywriting, dan performa konten brand mitra.",
  },
];

const steps = [
  {
    title: "Login",
    description: "Masuk atau buat akun",
  },
  {
    title: "Daftar Magang / Kerja",
    description: "Pilih program magang atau lowongan kerja yang tersedia",
  },
  {
    title: "Pengisian Data",
    description: "Lengkapi data diri dan dokumen",
  },
  {
    title: "Konfirmasi Admin",
    description: "Admin akan memverifikasi data kamu",
  },
  {
    title: "Menunggu Status",
    description: "Pantau status pendaftaran",
  },
  {
    title: "Selesai",
    description: "Selamat! Kamu siap memulai magang atau bekerja",
  },
];

const navLinkClass =
  "text-sm font-medium text-[#635D59] transition hover:text-[#A85F46] dark:text-[#B1AAA4] dark:hover:text-[#D97B5E]";

const cardClass =
  "rounded-xl border border-[#E3DAD3] bg-white dark:border-[#3D3833] dark:bg-[#24211E]";

const sectionClass =
  "mx-auto max-w-7xl border-t border-[#E3DAD3] px-4 py-12 sm:px-6 lg:px-8 dark:border-[#3D3833]";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-semibold uppercase tracking-wider text-[#A85F46] dark:text-[#D97B5E]">
      {children}
    </span>
  );
}

function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#A85F46] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#904C34] dark:bg-[#D97B5E] dark:text-[#1A1816] dark:hover:bg-[#EB9679]"
    >
      {children}
    </Link>
  );
}

export default function BerandaPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");
  const [requirementTab, setRequirementTab] =
    useState<RequirementType>("magang");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userName, setUserName] = useState("Pengguna");

  useEffect(() => {
    async function loadUser() {
      try {
        const response = await fetch("/api/auth/me");
        if (!response.ok) return;
        const data = await response.json();
        if (data.user?.name) setUserName(data.user.name);
      } catch (error) {
        console.error("Gagal mengambil data pengguna:", error);
      }
    }
    loadUser();
  }, []);


  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function toggleTheme() {
    const nextTheme = !darkMode;

    setDarkMode(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem(
      "rumah-magang-theme",
      nextTheme ? "dark" : "light"
    );
  }

  const filteredOpportunities = opportunities.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <div className="min-h-screen bg-[#F6ECE0] font-[Inter,sans-serif] text-[#302C28] transition-colors dark:bg-[#1A1816] dark:text-[#F5F0EB]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E3DAD3] bg-[#F6ECE0]/95 backdrop-blur dark:border-[#3D3833] dark:bg-[#1A1816]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/beranda" className="flex shrink-0 items-center gap-2">
            <Image
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <span className="font-semibold tracking-tight">
              Rumah Magang
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 md:flex"
          >
            <Link
              href="/beranda"
              className="text-sm font-semibold text-[#A85F46] dark:text-[#D97B5E]"
            >
              Dashboard
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                className={`${navLinkClass} inline-flex items-center gap-1`}
              >
                Pendaftaran
                <svg
                  className={`h-4 w-4 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full z-50 mt-3 w-48 overflow-hidden rounded-lg border border-[#E3DAD3] bg-white py-1 shadow-lg dark:border-[#3D3833] dark:bg-[#24211E]">
                  <Link
                    href="/daftar-magang"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-3 text-sm transition hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                  >
                    Daftar Magang
                  </Link>
                  <Link
                    href="/daftar-kerja"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-3 text-sm transition hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                  >
                    Daftar Kerja
                  </Link>
                </div>
              )}
            </div>

            <Link href="/status-pendaftaran" className={navLinkClass}>
              Status Seleksi
            </Link>
            <Link href="/absensi" className={navLinkClass}>
              Absensi
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"
              }
              aria-pressed={darkMode}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3DAD3] bg-white transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              {darkMode ? (
                <svg
                  className="h-5 w-5 text-[#E5C370]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m14.14-14.14-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <Link
              href="/profil"
              className="inline-flex items-center gap-2 rounded-full border border-[#E3DAD3] bg-white px-2.5 py-1.5 transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A85F46] text-xs font-semibold text-white dark:bg-[#D97B5E] dark:text-[#1A1816]">
                A
              </span>
              <span className="hidden text-sm font-medium sm:inline">
                {userName.toLowerCase().replace(/\s+/g, "")}
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden">
        {/* GREETING DAN STATUS */}
        <section
          id="beranda"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E3DAD3] bg-white px-3 py-1.5 text-xs text-[#635D59] dark:border-[#3D3833] dark:bg-[#24211E] dark:text-[#B1AAA4]">
                  <span className="h-2 w-2 rounded-full bg-[#78845B] dark:bg-[#8B9A6D]" />
                  Dashboard Peserta • Magang & Lowongan Kerja
                </span>

                <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[40px]">
                  Halo,{" "}
                  <span className="text-[#A85F46] dark:text-[#D97B5E]">
                    {userName}
                  </span>
                  !
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-[#635D59] sm:text-base dark:text-[#B1AAA4]">
                  Pantau proses pendaftaran magang maupun lamaran kerjamu di
                  sini.
                </p>
              </div>

              <div className={`${cardClass} flex flex-col gap-5 p-6 sm:p-8`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <SectionLabel>STATUS PENDAFTARAN</SectionLabel>
                    <h2 className="mt-2 text-lg font-semibold leading-7">
                      Kamu belum mendaftar program apapun.
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                      Pilih jalur pendaftaran yang sesuai dengan tujuanmu saat
                      ini: program magang terstruktur atau lowongan kerja penuh
                      waktu.
                    </p>
                  </div>

                  <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F2E8DC] text-[#A85F46] sm:flex dark:bg-[#2C2824] dark:text-[#D97B5E]">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-[#E3DAD3] pt-5 dark:border-[#3D3833]">
                  <PrimaryButton href="/daftar-magang">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6" />
                    </svg>
                    Daftar Magang
                  </PrimaryButton>

                  <Link
                    href="/daftar-kerja"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-5 py-3 text-sm font-semibold transition hover:bg-[#E9E1DB] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                  >
                    <svg
                      className="h-4 w-4 text-[#78845B] dark:text-[#E5C370]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                    Daftar Kerja (Loker)
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className={`${cardClass} overflow-hidden`}>
                <Image
                  src="/images/internship-documentary.png"
                  alt="Ilustrasi kegiatan peserta magang"
                  width={900}
                  height={650}
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className={`${cardClass} p-4`}>
                  <p className="font-semibold">Program Magang</p>
                  <p className="mt-1 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                    3–4 Bulan • Onsite & Mentor
                  </p>
                </div>
                <div className={`${cardClass} p-4`}>
                  <p className="font-semibold">Lowongan Kerja</p>
                  <p className="mt-1 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                    Full-Time & Kontrak
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TAHAPAN PENDAFTARAN */}
        <section id="tahapan" className={sectionClass}>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionLabel>ALUR PROSES</SectionLabel>
              <h2 className="mt-2 text-2xl font-bold">
                Tahapan{" "}
                <span className="text-[#A85F46] dark:text-[#D97B5E]">
                  Pendaftaran
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#635D59] dark:text-[#B1AAA4]">
              Enam langkah jelas untuk pendaftaran program magang maupun
              lamaran lowongan kerja di Rumah Magang.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={`${cardClass} flex items-start gap-4 p-5`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    index === 5
                      ? "bg-[#78845B] text-white dark:bg-[#E5C370] dark:text-[#1A1816]"
                      : "bg-[#A85F46] text-white dark:bg-[#D97B5E] dark:text-[#1A1816]"
                  }`}
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-[#635D59] dark:text-[#B1AAA4]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SYARAT PENDAFTARAN */}
        <section id="syarat" className={sectionClass}>
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold">
                Syarat{" "}
                <span className="text-[#A85F46] dark:text-[#D97B5E]">
                  Pendaftaran
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                Siapkan dokumen berikut sebelum mengajukan pendaftaran magang
                atau lamaran kerja.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Pilih syarat pendaftaran"
              className="inline-flex self-start rounded-lg border border-[#E3DAD3] bg-white p-1 dark:border-[#3D3833] dark:bg-[#24211E]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={requirementTab === "magang"}
                onClick={() => setRequirementTab("magang")}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  requirementTab === "magang"
                    ? "bg-[#A85F46] text-white dark:bg-[#D97B5E] dark:text-[#1A1816]"
                    : "text-[#635D59] dark:text-[#B1AAA4]"
                }`}
              >
                Syarat Magang
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={requirementTab === "loker"}
                onClick={() => setRequirementTab("loker")}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  requirementTab === "loker"
                    ? "bg-[#A85F46] text-white dark:bg-[#D97B5E] dark:text-[#1A1816]"
                    : "text-[#635D59] dark:text-[#B1AAA4]"
                }`}
              >
                Syarat Kerja
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {requirements[requirementTab].map((item) => (
              <div key={item.title} className={`${cardClass} p-5`}>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#635D59] dark:text-[#B1AAA4]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <Link
              href={
                requirementTab === "magang"
                  ? "/daftar-magang"
                  : "/daftar-kerja"
              }
              className="text-sm font-semibold text-[#A85F46] hover:underline dark:text-[#D97B5E]"
            >
              Lihat Selengkapnya →
            </Link>
          </div>
        </section>

        {/* PROGRAM DAN LOWONGAN */}
        <section id="program" className={sectionClass}>
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold">
                Program Magang &{" "}
                <span className="text-[#A85F46] dark:text-[#D97B5E]">
                  Loker Tersedia
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                Pilih program magang atau lowongan kerja yang sesuai dengan
                bidang keahlianmu.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter program dan loker"
                className="inline-flex rounded-lg border border-[#E3DAD3] bg-white p-1 dark:border-[#3D3833] dark:bg-[#24211E]"
              >
                {(
                  [
                    ["all", "Semua"],
                    ["magang", "Magang"],
                    ["loker", "Loker"],
                  ] as [FilterType, string][]
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={filter === value}
                    onClick={() => setFilter(value)}
                    className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                      filter === value
                        ? "bg-[#A85F46] text-white dark:bg-[#D97B5E] dark:text-[#1A1816]"
                        : "text-[#635D59] dark:text-[#B1AAA4]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredOpportunities.map((item, index) => (
              <article
                key={item.title}
                className={`${cardClass} flex flex-col justify-between gap-5 p-5 shadow-sm`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item.category === "magang"
                          ? index === 2
                            ? "bg-[#DDBB69] text-[#251A00] dark:bg-[#2C2824] dark:text-[#E5C370]"
                            : "bg-[#A85F46] text-white dark:bg-[#2C2824] dark:text-[#D97B5E]"
                          : "bg-[#78845B] text-white dark:bg-[#2C2824] dark:text-[#E5C370]"
                      }`}
                    >
                      {item.badge}
                    </span>
                    <span className="text-right text-xs text-[#635D59] dark:text-[#B1AAA4]">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={
                    item.category === "magang"
                      ? "/daftar-magang"
                      : "/daftar-kerja"
                  }
                  className={`inline-flex w-full items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold transition ${
                    item.category === "magang"
                      ? "bg-[#A85F46] text-white hover:bg-[#904C34] dark:bg-[#D97B5E] dark:text-[#1A1816] dark:hover:bg-[#EB9679]"
                      : "border border-[#E3DAD3] bg-[#F2E8DC] hover:bg-[#E9E1DB] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                  }`}
                >
                  Lihat Detail
                </Link>
              </article>
            ))}
          </div>

          {filteredOpportunities.length === 0 && (
            <p className="py-10 text-center text-sm text-[#635D59] dark:text-[#B1AAA4]">
              Belum ada program yang tersedia.
            </p>
          )}
        </section>
      </main>

      {/* FOOTER */}
      <footer
        id="kontak"
        className="border-t border-[#E3DAD3] bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#2C2824]"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-[#E3DAD3] pb-8 dark:border-[#3D3833] md:grid-cols-12">
            <div className="flex flex-col gap-4 md:col-span-4">
              <div className="flex items-center gap-2">
                <Image
                  src="/images/logo-galeri-magang.png"
                  alt="Logo Rumah Magang"
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
                <span className="font-semibold">Rumah Magang</span>
              </div>
              <p className="text-sm leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                Menghubungkanmu dengan program magang berkualitas, lowongan
                kerja terkurasi, mentor berpengalaman, dan komunitas yang
                mendukung pertumbuhanmu.
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="mb-4 text-sm font-semibold">Tautan</h3>
              <ul className="space-y-3 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                <li><Link href="/beranda" className="hover:text-[#A85F46]">Beranda</Link></li>
                <li><Link href="/beranda#tahapan" className="hover:text-[#A85F46]">Tentang</Link></li>
                <li><Link href="/beranda#program" className="hover:text-[#A85F46]">Program</Link></li>
                <li><Link href="/beranda#syarat" className="hover:text-[#A85F46]">Event</Link></li>
                <li><Link href="/beranda#syarat" className="hover:text-[#A85F46]">FAQ</Link></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="mb-4 text-sm font-semibold">Layanan</h3>
              <ul className="space-y-3 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                <li><Link href="/daftar-magang" className="hover:text-[#A85F46]">Daftar Magang</Link></li>
                <li><Link href="/daftar-kerja" className="hover:text-[#A85F46]">Daftar Kerja</Link></li>
                <li><Link href="/beranda#tahapan" className="hover:text-[#A85F46]">Keunggulan</Link></li>
                <li><Link href="/beranda#program" className="hover:text-[#A85F46]">Testimoni</Link></li>
                <li><Link href="/beranda#program" className="hover:text-[#A85F46]">Alumni</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="mb-4 text-sm font-semibold">Kontak</h3>
              <div className="space-y-3 text-sm leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                <p>+62 857-0721-0207</p>
                <p>rumahmagangcorp@gmail.com</p>
                <p>
                  Trillium Office & Residence, Lantai 2, Jl. Pemuda No. 108–116,
                  Kecamatan Genteng, Surabaya, Jawa Timur 60271
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center sm:flex-row sm:text-left">
            <span className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
              © 2026 Rumah Magang. Semua hak dilindungi.
            </span>
            <div className="flex gap-5 text-xs text-[#635D59] dark:text-[#B1AAA4]">
              <Link href="/kebijakan-privasi" className="hover:text-[#A85F46]">
                Kebijakan Privasi
              </Link>
              <Link href="/syarat-ketentuan" className="hover:text-[#A85F46]">
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
