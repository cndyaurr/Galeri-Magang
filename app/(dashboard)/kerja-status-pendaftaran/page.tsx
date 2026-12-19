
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
    title: "Daftar Kerja",
    description: "Lowongan kerja dipilih",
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
    description: "Resmi diterima kerja",
  },
];

const preparations = [
  "Bawa KTP dan Ijazah asli & NPWP (jika ada) untuk verifikasi berkas.",
  "Siapkan laptop pribadi untuk kebutuhan orientasi dan pekerjaan harian.",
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

function PhoneIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0"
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
  );
}

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg
      className="w-4 h-4 text-[#E5C370]"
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
  ) : (
    <svg
      className="w-4 h-4 text-[#302C28]"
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
  );
}

export default function KerjaStatusPendaftaranPage() {
  const [dark, setDark] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const shouldUseDark = savedTheme === "dark";

    setDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  function toggleTheme() {
    const nextTheme = !dark;

    setDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem(
      "rumah-magang-theme",
      nextTheme ? "dark" : "light"
    );
  }

  return (
    <div className="min-h-screen bg-[#F6ECE0] text-[#302C28] transition-colors duration-150 dark:bg-[#1A1816] dark:text-[#F5F0EB]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E3DAD3] bg-[#F6ECE0]/95 backdrop-blur dark:border-[#3D3833] dark:bg-[#1A1816]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-12">
          <Link
            href="/beranda"
            className="flex shrink-0 items-center gap-2"
          >
            <Image
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
              priority
            />
            <span className="font-display text-base font-semibold tracking-tight">
              Rumah Magang
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 md:flex"
          >
            <Link
              href="/beranda"
              className="text-sm font-medium text-[#635D59] transition hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white"
            >
              Dashboard
            </Link>

            <div className="relative">
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="inline-flex items-center gap-1 text-sm font-medium text-[#635D59] transition hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white"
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
                <div className="absolute left-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-lg border border-[#E3DAD3] bg-white py-1.5 shadow-lg dark:border-[#3D3833] dark:bg-[#24211E]">
                  <Link
                    href="/daftar-magang"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 text-sm transition hover:bg-[#E9E1DB] dark:hover:bg-[#34302C]"
                  >
                    Daftar Magang
                  </Link>
                  <Link
                    href="/daftar-kerja"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 text-sm transition hover:bg-[#E9E1DB] dark:hover:bg-[#34302C]"
                  >
                    Daftar Kerja
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/kerja-status-pendaftaran"
              className="text-sm font-semibold text-[#A85F46] dark:text-[#D97B5E]"
            >
              Status Seleksi
            </Link>

            <Link
              href="/absensi"
              className="text-sm font-medium text-[#635D59] transition hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white"
            >
              Absensi
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
              }
              aria-pressed={dark}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3DAD3] bg-white transition hover:bg-[#F2E8DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85F46] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              <ThemeIcon dark={dark} />
            </button>

            <Link
              href="/profil"
              className="inline-flex items-center gap-2 rounded-full border border-[#E3DAD3] bg-white px-2.5 py-1.5 transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              <span className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-[#BA1A1A] text-white">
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
              <span className="hidden text-xs font-medium sm:inline">
                amarazoeya
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative isolate overflow-hidden">
        {/* BACKGROUND DECORATION */}
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 h-full w-full text-[#E3DAD3] opacity-40 dark:text-[#3D3833]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M-120 240 C 260 110, 620 400, 980 220 C 1220 100, 1380 180, 1560 120"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M-80 560 C 320 420, 680 680, 1080 500 C 1280 410, 1420 480, 1580 420"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M-100 820 C 340 700, 740 880, 1140 740 C 1320 680, 1440 720, 1560 680"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* SIDEBAR */}
            <aside className="flex flex-col gap-6 lg:col-span-4">
              <div className="flex flex-col gap-4 rounded-xl border border-[#E3DAD3] bg-white p-5 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] sm:p-6">
                <h2 className="font-display text-[22px] font-semibold leading-8">
                  Tahapan Pendaftaran
                </h2>

                <ol className="flex flex-col gap-4">
                  {steps.map((step, index) => {
                    const active = index === steps.length - 1;

                    return (
                      <li
                        key={step.title}
                        className={`flex items-start gap-3 ${
                          active
                            ? "mx-[-8px] rounded-lg border border-[#78845B]/40 bg-[#F2E8DC] p-2 dark:border-[#E5C370]/50 dark:bg-[#2C2824]"
                            : ""
                        }`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02]">
                          <CheckIcon />
                        </span>
                        <div>
                          <p
                            className={`text-sm font-semibold ${
                              active
                                ? "text-[#904C34] dark:text-[#D97B5E]"
                                : ""
                            }`}
                          >
                            {step.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-[18px] text-[#635D59] dark:text-[#B1AAA4]">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* HELP CARD */}
              <div className="flex flex-col gap-3 rounded-xl border border-[#E3DAD3] bg-white p-5 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] sm:p-6">
                <h3 className="font-display text-base font-semibold">
                  Butuh Bantuan?
                </h3>
                <p className="text-xs leading-[18px] text-[#635D59] dark:text-[#B1AAA4]">
                  Ada pertanyaan sebelum hari pertama kerja? Hubungi tim kami
                  via WhatsApp.
                </p>
                <a
                  href="https://wa.me/6285707210207"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-4 py-2.5 text-sm font-semibold transition hover:bg-[#E9E1DB] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                >
                  <span className="text-[#78845B] dark:text-[#E5C370]">
                    <PhoneIcon />
                  </span>
                  Hubungi Kami
                </a>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <div className="lg:col-span-8">
              <div className="flex flex-col gap-8 rounded-xl border border-[#E3DAD3] bg-white p-5 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] sm:p-8">
                {/* PAGE HEADER */}
                <div className="flex flex-col justify-between gap-3 border-b border-[#E3DAD3] pb-5 dark:border-[#3D3833] sm:flex-row sm:items-center">
                  <div>
                    <h1 className="font-display text-[22px] font-bold leading-8 sm:text-[28px]">
                      Selamat! Kamu Lulus Interview
                    </h1>
                    <p className="mt-2 text-sm leading-5 text-[#635D59] dark:text-[#B1AAA4]">
                      Selamat bergabung sebagai karyawan di Rumah Magang.
                      Berikut jadwal hari pertama kerjamu.
                    </p>
                  </div>
                  <span className="self-start whitespace-nowrap rounded-full bg-[#78845B] px-3 py-1.5 text-xs font-semibold text-white dark:bg-[#8B9A6D] dark:text-[#151F02] sm:self-center">
                    Lulus Seleksi
                  </span>
                </div>

                <div className="flex flex-col gap-8">
                  {/* ACCEPTANCE STATUS */}
                  <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#78845B] bg-[#F2E8DC] p-4 dark:border-[#E5C370] dark:bg-[#2C2824] sm:flex-row sm:items-center sm:p-5">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02]">
                        <CheckIcon className="h-6 w-6" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-semibold">
                            Resmi Diterima sebagai Karyawan
                          </span>
                          <span className="rounded-full bg-[#78845B] px-2.5 py-0.5 text-xs font-semibold text-white dark:bg-[#8B9A6D] dark:text-[#151F02]">
                            Lulus Interview
                          </span>
                        </div>
                        <p className="text-xs leading-5 text-[#635D59] dark:text-[#B1AAA4]">
                          #RK-2026-0418 • Daftar Kerja (UI/UX Designer) •
                          Dinyatakan Lulus 08 Des 2026
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ONBOARDING SCHEDULE */}
                  <section className="flex flex-col gap-4 rounded-xl border border-[#E3DAD3] bg-[#F2E8DC] p-4 dark:border-[#3D3833] dark:bg-[#2C2824] sm:p-5">
                    <div>
                      <h2 className="text-base font-semibold">
                        Jadwal Onboarding & Hari Pertama
                      </h2>
                      <p className="mt-1 text-sm leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                        Berdasarkan hasil interview, kamu dinyatakan lulus
                        seleksi kerja. Silakan hadir untuk sesi orientasi,
                        penandatanganan kontrak kerja (PKWT), dan pengenalan
                        tim.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 border-t border-[#E3DAD3] pt-4 dark:border-[#3D3833] sm:grid-cols-2">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-[#635D59] dark:text-[#B1AAA4]">
                          Tanggal Mulai Kerja
                        </span>
                        <span className="text-sm">
                          Senin, 14 Desember 2026
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-[#635D59] dark:text-[#B1AAA4]">
                          Jam Masuk
                        </span>
                        <span className="text-sm">09.00 WIB</span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-[#635D59] dark:text-[#B1AAA4]">
                          Posisi & Status Kerja
                        </span>
                        <span className="text-sm">
                          UI/UX Designer (Full-Time)
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-[#635D59] dark:text-[#B1AAA4]">
                          Atasan / Manager
                        </span>
                        <span className="text-sm">
                          Raka Pratama, S.Ds. (Lead Product)
                        </span>
                      </div>

                      <div className="flex flex-col gap-1 sm:col-span-2">
                        <span className="text-xs font-medium text-[#635D59] dark:text-[#B1AAA4]">
                          Lokasi Kerja
                        </span>
                        <span className="text-sm leading-6">
                          Trillium Office & Residence, Lantai 2, Jl. Pemuda
                          No. 108–116, Surabaya
                        </span>
                      </div>
                    </div>
                  </section>

                  {/* FIRST DAY PREPARATION */}
                  <section className="flex flex-col gap-3">
                    <h2 className="text-base font-semibold">
                      Persiapan Hari Pertama
                    </h2>

                    <div className="flex flex-col gap-2">
                      {preparations.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-3 rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] p-4 dark:border-[#3D3833] dark:bg-[#2C2824]"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02]">
                            <CheckIcon className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-sm leading-5">{item}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* ACTIONS */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E3DAD3] pt-5 dark:border-[#3D3833]">
                    <Link
                      href="/beranda"
                      className="rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-5 py-3 text-sm font-semibold transition hover:bg-[#E9E1DB] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                    >
                      Kembali ke Beranda
                    </Link>

                    <a
                      href="#kontak"
                      className="rounded-lg bg-[#A85F46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#904C34] dark:bg-[#D97B5E] dark:text-[#1A1816] dark:hover:bg-[#EB9679]"
                    >
                      Konfirmasi Mulai Kerja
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
        className="border-t border-[#E3DAD3] bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#2C2824]"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 border-b border-[#E3DAD3] pb-8 dark:border-[#3D3833] md:grid-cols-12">
            {/* BRAND */}
            <div className="flex flex-col gap-4 md:col-span-4">
              <div className="flex items-center gap-2">
                <Image
                  src="/images/logo-galeri-magang.png"
                  alt="Logo Rumah Magang"
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
                <span className="font-display text-base font-semibold">
                  Rumah Magang
                </span>
              </div>
              <p className="text-xs leading-5 text-[#635D59] dark:text-[#B1AAA4]">
                Menghubungkanmu dengan program magang berkualitas, lowongan
                kerja terkurasi, mentor berpengalaman, dan komunitas yang
                mendukung pertumbuhanmu.
              </p>
            </div>

            {/* LINKS */}
            <div className="flex flex-col gap-3 md:col-span-2">
              <h3 className="text-sm font-semibold">Tautan</h3>
              <ul className="flex flex-col gap-2 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                <li><Link className="hover:text-[#A85F46]" href="/beranda">Beranda</Link></li>
                <li><Link className="hover:text-[#A85F46]" href="/beranda#tahapan">Tentang</Link></li>
                <li><Link className="hover:text-[#A85F46]" href="/beranda#program">Program</Link></li>
                <li><a className="hover:text-[#A85F46]" href="#kontak">Event</a></li>
                <li><a className="hover:text-[#A85F46]" href="#kontak">FAQ</a></li>
              </ul>
            </div>

            {/* SERVICES */}
            <div className="flex flex-col gap-3 md:col-span-2">
              <h3 className="text-sm font-semibold">Layanan</h3>
              <ul className="flex flex-col gap-2 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                <li><Link className="hover:text-[#A85F46]" href="/daftar-magang">Daftar Magang</Link></li>
                <li><Link className="hover:text-[#A85F46]" href="/daftar-kerja">Daftar Kerja</Link></li>
                <li><Link className="hover:text-[#A85F46]" href="/beranda#tahapan">Keunggulan</Link></li>
                <li><Link className="hover:text-[#A85F46]" href="/beranda#program">Testimoni</Link></li>
                <li><Link className="hover:text-[#A85F46]" href="/beranda#program">Alumni</Link></li>
              </ul>
            </div>

            {/* CONTACT */}
            <div className="flex flex-col gap-3 md:col-span-4">
              <h3 className="text-sm font-semibold">Kontak</h3>
              <div className="flex flex-col gap-2 text-xs leading-5 text-[#635D59] dark:text-[#B1AAA4]">
                <a href="https://wa.me/6285707210207" target="_blank" rel="noreferrer" className="hover:text-[#A85F46]">
                  +62 857-0721-0207
                </a>
                <a href="mailto:rumahmagangcorp@gmail.com" className="hover:text-[#A85F46]">
                  rumahmagangcorp@gmail.com
                </a>
                <p>
                  Trillium Office & Residence, Lantai 2, Jl. Pemuda No.
                  108–116, Kecamatan Genteng, Surabaya, Jawa Timur 60271
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Trillium+Office+Residence+Surabaya"
                  target="_blank"
                  rel="noreferrer"
                  className="self-start font-semibold text-[#904C34] hover:underline dark:text-[#D97B5E]"
                >
                  Lokasi Kami →
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-[#635D59] dark:text-[#B1AAA4] sm:flex-row">
            <span>© 2026 Rumah Magang. Semua hak dilindungi.</span>
            <div className="flex items-center gap-6">
              <a href="#kontak" className="hover:text-[#302C28] dark:hover:text-white">
                Kebijakan Privasi
              </a>
              <a href="#kontak" className="hover:text-[#302C28] dark:hover:text-white">
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
