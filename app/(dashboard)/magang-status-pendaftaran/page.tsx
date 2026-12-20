
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const steps = [
  {
    title: "Login",
    description: "Masuk atau buat akun",
  },
  {
    title: "Daftar Program / Lowongan",
    description: "Jalur pendaftaran dipilih",
  },
  {
    title: "Pengisian Data",
    description: "Data diri dan dokumen terkirim",
  },
  {
    title: "Konfirmasi Admin",
    description: "Berkas disetujui admin",
  },
  {
    title: "Interview",
    description: "Sesi interview selesai",
  },
  {
    title: "Lulus & Onboarding",
    description: "Resmi diterima magang",
  },
];

const preparations = [
  "Bawa KTP dan Surat Pengantar Magang / KTM asli untuk verifikasi berkas.",
  "Siapkan laptop pribadi untuk kebutuhan orientasi dan tugas magang.",
  "Hadir 15 menit lebih awal dengan pakaian rapi dan sopan.",
];

function CheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ThemeIcon() {
  return (
    <>
      <svg
        className="hidden h-4 w-4 text-dark-secondary dark:block"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41-1.41" />
      </svg>

      <svg
        className="block h-4 w-4 text-light-on-surface dark:hidden"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    </>
  );
}

export default function MagangStatusPendaftaranPage() {
  const [isDark, setIsDark] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const dark = savedTheme === "dark";

    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const toggleTheme = () => {
    const nextTheme = !isDark;

    setIsDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);

    localStorage.setItem(
      "rumah-magang-theme",
      nextTheme ? "dark" : "light"
    );
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (!target.closest("#pendaftaran-dropdown")) {
        setDropdownOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="min-h-screen bg-light-surface font-body text-light-on-surface antialiased transition-colors duration-150 dark:bg-dark-surface dark:text-dark-on-surface">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface/95 dark:border-dark-outline-variant dark:bg-dark-surface/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-12">
          <Link
            href="/beranda"
            className="flex shrink-0 items-center gap-2"
          >
            <div className="relative h-10 w-10 shrink-0">
              <Image
                src="/images/logo-galeri-magang.png"
                alt="Logo Rumah Magang"
                fill
                className="object-contain"
                priority
              />
            </div>

            <span className="font-title text-base font-semibold tracking-tight">
              Rumah Magang
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 md:flex"
          >
            <Link
              href="/beranda"
              className="font-label text-[13px] text-light-on-surface-variant transition-colors hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface"
            >
              Dashboard
            </Link>

            <div className="relative" id="pendaftaran-dropdown">
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={(event) => {
                  event.stopPropagation();
                  setDropdownOpen((open) => !open);
                }}
                className="inline-flex items-center gap-1 font-label text-[13px] text-light-on-surface-variant transition-colors hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface"
              >
                Pendaftaran

                <svg
                  className={`h-3.5 w-3.5 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {dropdownOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full z-50 mt-2 w-48 rounded-lg border border-light-outline-variant bg-light-surface-container py-1.5 shadow-md dark:border-dark-outline-variant dark:bg-dark-surface-container"
                >
                  <Link
                    href="/daftar-magang"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 font-label text-[13px] transition-colors hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                  >
                    Daftar Magang
                  </Link>

                  <Link
                    href="/daftar-kerja"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 font-label text-[13px] transition-colors hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                  >
                    Daftar Kerja
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/status-pendaftaran"
              className="font-label text-[13px] text-light-primary-hover dark:text-dark-primary"
            >
              Status Seleksi
            </Link>

            <Link
              href="/absensi"
              className="font-label text-[13px] text-light-on-surface-variant transition-colors hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface"
            >
              Absensi
            </Link>
          </nav>

          {/* HEADER ACTIONS */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
              }
              aria-pressed={isDark}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container text-light-on-surface transition-colors hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container dark:text-dark-on-surface dark:hover:bg-dark-surface-variant dark:focus-visible:ring-dark-primary"
            >
              <ThemeIcon />
            </button>

            <Link
              href="/profil"
              className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container px-2.5 py-1.5 transition-colors hover:bg-light-surface-container-low dark:border-dark-outline-variant dark:bg-dark-surface-container dark:hover:bg-dark-surface-variant"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-error text-on-error">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
              </span>

              <span className="hidden font-label text-[13px] sm:inline">
                amarazoeya
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-0 overflow-hidden">
       

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* SIDEBAR */}
            <aside className="flex flex-col gap-6 lg:col-span-4">
              <div className="flex flex-col gap-4 rounded-2xl border border-light-outline-variant bg-light-surface-container p-6 shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container">
                <h2 className="font-headline text-[22px] font-semibold">
                  Tahapan Pendaftaran
                </h2>

                <ol className="flex flex-col gap-4">
                  {steps.map((step, index) => {
                    const active = index === steps.length - 1;

                    return (
                      <li
                        key={step.title}
                        className={`flex items-start gap-2 rounded-lg ${
                          active
                            ? "-mx-2 border border-light-secondary/40 bg-light-surface-container-low p-2 dark:border-dark-secondary/50 dark:bg-dark-surface-container-low"
                            : ""
                        }`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-secondary text-light-on-secondary dark:bg-dark-tertiary dark:text-dark-on-tertiary">
                          <CheckIcon />
                        </span>

                        <div>
                          <p
                            className={`font-label text-sm font-semibold ${
                              active
                                ? "text-light-primary-hover dark:text-dark-primary"
                                : ""
                            }`}
                          >
                            {step.title}
                          </p>

                          <p className="mt-0.5 text-xs leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* HELP CARD */}
              <div className="flex flex-col gap-2 rounded-2xl border border-light-outline-variant bg-light-surface-container p-6 shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container">
                <h3 className="font-title text-base font-semibold">
                  Butuh Bantuan?
                </h3>

                <p className="text-xs leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Ada pertanyaan sebelum hari pertama orientasi magang?
                  Hubungi tim kami via WhatsApp.
                </p>

                <a
                  href="https://wa.me/6285707210207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 font-label text-[13px] font-medium transition-colors hover:bg-light-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:bg-dark-surface-variant"
                >
                  <svg
                    className="h-4 w-4 text-light-secondary dark:text-dark-secondary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>

                  Hubungi Kami
                </a>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <div className="lg:col-span-8">
              <div className="flex flex-col gap-8 rounded-2xl border border-light-outline-variant bg-light-surface-container p-5 shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container sm:p-8">
                {/* PAGE HEADER */}
                <div className="flex flex-col justify-between gap-3 border-b border-light-outline-variant pb-4 dark:border-dark-outline-variant sm:flex-row sm:items-center">
                  <div className="flex flex-col gap-1">
                    <h1 className="font-headline text-[22px] font-bold leading-8 tracking-tight sm:text-[28px]">
                      Selamat! Kamu Lulus Interview
                    </h1>

                    <p className="text-sm leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Selamat bergabung di program Rumah Magang. Berikut
                      jadwal onboarding dan hari pertamamu.
                    </p>
                  </div>

                  <span className="self-start whitespace-nowrap rounded-full bg-light-secondary px-3 py-1.5 font-label text-xs font-medium text-light-on-secondary dark:bg-dark-tertiary dark:text-dark-on-tertiary sm:self-auto">
                    Lulus Seleksi
                  </span>
                </div>

                <div className="flex flex-col gap-8">
                  {/* ACCEPTED STATUS */}
                  <div className="flex flex-col justify-between gap-4 rounded-xl border border-light-secondary bg-light-surface-container-low p-4 dark:border-dark-secondary dark:bg-dark-surface-container-low sm:flex-row sm:items-center sm:p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-light-secondary text-light-on-secondary dark:bg-dark-tertiary dark:text-dark-on-tertiary">
                        <CheckIcon className="h-6 w-6" />
                      </div>

                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-title text-base font-semibold">
                            Resmi Diterima sebagai Peserta Magang
                          </span>

                          <span className="rounded-full bg-light-secondary px-2.5 py-0.5 font-label text-xs font-medium text-light-on-secondary dark:bg-dark-tertiary dark:text-dark-on-tertiary">
                            Lulus Interview
                          </span>
                        </div>

                        <p className="text-xs leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          #RM-2026-0418 • Daftar Magang (UI/UX Designer) •
                          Dinyatakan Lulus 08 Des 2026
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ONBOARDING SCHEDULE */}
                  <div className="flex flex-col gap-4 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4 dark:border-dark-outline-variant dark:bg-dark-surface-container-low sm:p-6">
                    <div className="flex flex-col gap-1">
                      <h2 className="font-title text-base font-semibold">
                        Jadwal Onboarding &amp; Hari Pertama
                      </h2>

                      <p className="text-sm leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Berdasarkan hasil interview, kamu dinyatakan lulus
                        seleksi magang. Silakan hadir untuk sesi orientasi,
                        penandatanganan perjanjian magang, dan pengenalan
                        mentor.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 border-t border-light-outline-variant pt-4 dark:border-dark-outline-variant sm:grid-cols-2">
                      <div className="flex flex-col gap-1">
                        <span className="font-label text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Tanggal Mulai Magang
                        </span>

                        <span className="text-sm tabular-nums">
                          Senin, 14 Desember 2026
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="font-label text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Jam Masuk
                        </span>

                        <span className="text-sm tabular-nums">
                          09.00 WIB
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="font-label text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Divisi / Program Magang
                        </span>

                        <span className="text-sm">
                          UI/UX Design (Magang Bersertifikat)
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="font-label text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Mentor Pembimbing
                        </span>

                        <span className="text-sm">
                          Tim HR &amp; Lead Designer
                        </span>
                      </div>

                      <div className="flex flex-col gap-1 sm:col-span-2">
                        <span className="font-label text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Lokasi Magang
                        </span>

                        <span className="text-sm">
                          Trillium Office &amp; Residence, Lantai 2, Jl.
                          Pemuda No. 108–116, Surabaya
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* PREPARATION CHECKLIST */}
                  <div className="flex flex-col gap-3">
                    <h2 className="font-title text-base font-semibold">
                      Persiapan Hari Pertama
                    </h2>

                    <div className="flex flex-col gap-2">
                      {preparations.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4 dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-light-secondary text-light-on-secondary dark:bg-dark-tertiary dark:text-dark-on-tertiary">
                            <CheckIcon className="h-3.5 w-3.5" />
                          </span>

                          <span className="text-sm leading-5">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant pt-4 dark:border-dark-outline-variant">
                    <Link
                      href="/beranda"
                      className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-6 py-3 font-label text-sm font-semibold transition-colors hover:bg-light-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:bg-dark-surface-variant"
                    >
                      Kembali ke Beranda
                    </Link>

                    <a
                      href="#kontak"
                      className="rounded-lg bg-light-primary px-6 py-3 font-label text-sm font-semibold text-light-on-primary transition-colors hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-on-primary dark:hover:bg-dark-primary-hover"
                    >
                      Konfirmasi Mulai Magang
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        id="kontak"
        className="border-t border-light-outline-variant bg-light-surface-container-low dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 border-b border-light-outline-variant pb-8 dark:border-dark-outline-variant md:grid-cols-12">
            {/* BRAND */}
            <div className="flex flex-col gap-4 md:col-span-4">
              <div className="flex items-center gap-2">
                <div className="relative h-9 w-9 shrink-0">
                  <Image
                    src="/images/logo-galeri-magang.png"
                    alt="Logo Rumah Magang"
                    fill
                    className="object-contain"
                  />
                </div>

                <span className="font-title text-base font-semibold">
                  Rumah Magang
                </span>
              </div>

              <p className="text-xs leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Menghubungkanmu dengan program magang berkualitas, lowongan
                kerja terkurasi, mentor berpengalaman, dan komunitas yang
                mendukung pertumbuhanmu.
              </p>
            </div>

            {/* LINKS */}
            <div className="flex flex-col gap-3 md:col-span-2">
              <h3 className="font-label text-sm font-semibold">Tautan</h3>

              <ul className="flex flex-col gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li>
                  <Link href="/beranda" className="hover:underline">
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link href="/beranda#tahapan" className="hover:underline">
                    Tentang
                  </Link>
                </li>
                <li>
                  <Link href="/beranda#program" className="hover:underline">
                    Program
                  </Link>
                </li>
                <li>
                  <a href="#kontak" className="hover:underline">
                    Event
                  </a>
                </li>
                <li>
                  <a href="#kontak" className="hover:underline">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* SERVICES */}
            <div className="flex flex-col gap-3 md:col-span-2">
              <h3 className="font-label text-sm font-semibold">Layanan</h3>

              <ul className="flex flex-col gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li>
                  <Link href="/daftar-magang" className="hover:underline">
                    Daftar Magang
                  </Link>
                </li>
                <li>
                  <Link href="/daftar-kerja" className="hover:underline">
                    Daftar Kerja
                  </Link>
                </li>
                <li>
                  <Link href="/beranda#tahapan" className="hover:underline">
                    Keunggulan
                  </Link>
                </li>
                <li>
                  <Link href="/beranda#program" className="hover:underline">
                    Testimoni
                  </Link>
                </li>
                <li>
                  <Link href="/beranda#program" className="hover:underline">
                    Alumni
                  </Link>
                </li>
              </ul>
            </div>

            {/* CONTACT */}
            <div className="flex flex-col gap-3 md:col-span-4">
              <h3 className="font-label text-sm font-semibold">Kontak</h3>

              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                +62 857-0721-0207
              </p>

              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                rumahmagangcorp@gmail.com
              </p>

              <p className="text-xs leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Trillium Office &amp; Residence, Lantai 2, Jl. Pemuda No.
                108–116, Kecamatan Genteng, Surabaya, Jawa Timur 60271
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Trillium+Office+Residence+Surabaya"
                target="_blank"
                rel="noopener noreferrer"
                className="self-start font-label text-[13px] text-light-primary-hover hover:underline dark:text-dark-primary"
              >
                Lokasi Kami →
              </a>
            </div>
          </div>

          {/* COPYRIGHT */}
          <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center sm:flex-row sm:text-left">
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              © 2026 Rumah Magang. Semua hak dilindungi.
            </span>

            <div className="flex items-center gap-6">
              <a
                href="#kontak"
                className="text-xs text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface"
              >
                Kebijakan Privasi
              </a>

              <a
                href="#kontak"
                className="text-xs text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface"
              >
                Syarat &amp; Ketentuan
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
