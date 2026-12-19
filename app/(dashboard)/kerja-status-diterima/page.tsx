
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const steps = [
  { title: "Login", description: "Masuk atau buat akun" },
  { title: "Daftar Kerja", description: "Lowongan kerja dipilih" },
  { title: "Pengisian Data", description: "Data diri dan dokumen terkirim" },
  { title: "Konfirmasi Admin", description: "Verifikasi selesai" },
  { title: "Menunggu Status", description: "Hasil keputusan tersedia" },
  { title: "Selesai", description: "Pendaftaran diterima admin" },
];

const documents = [
  "CV / Daftar Riwayat Hidup",
  "KTP",
  "KK",
  "Ijazah Terakhir",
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
      <path d="m20 6-11 11-5-5" />
    </svg>
  );
}

export default function KerjaStatusPendaftaranPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    setDarkMode(savedTheme === "dark");
    document.documentElement.classList.toggle(
      "dark",
      savedTheme === "dark"
    );
  }, []);

  const toggleTheme = () => {
    const nextTheme = !darkMode;
    setDarkMode(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem(
      "rumah-magang-theme",
      nextTheme ? "dark" : "light"
    );
  };

  const handleConfirm = () => {
    setConfirmed(true);
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface font-body antialiased transition-colors duration-150">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between gap-4">
          <Link href="/beranda" className="flex items-center gap-2 shrink-0">
            <Image
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              width={40}
              height={40}
              className="w-10 h-10 object-contain"
            />
            <span className="font-title text-base font-semibold tracking-tight">
              Rumah Magang
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/beranda"
              className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              Dashboard
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                className="flex items-center gap-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
              >
                Pendaftaran
                <svg
                  className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full mt-3 w-48 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-lg py-2 z-50">
                  <Link
                    href="/daftar-magang"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                  >
                    Daftar Magang
                  </Link>
                  <Link
                    href="/daftar-kerja"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                  >
                    Daftar Kerja
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/kerja-status-pendaftaran"
              className="text-sm font-semibold text-light-primary-hover dark:text-dark-primary"
            >
              Status Seleksi
            </Link>

            <Link
              href="/absensi"
              className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              Absensi
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              aria-pressed={darkMode}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-low dark:hover:bg-dark-surface-variant"
            >
              {darkMode ? (
                <svg className="w-4 h-4 text-dark-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <Link
              href="/profil-kerja"
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <span className="w-6 h-6 rounded-full bg-error text-white flex items-center justify-center">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
              </span>
              <span className="hidden sm:inline text-xs font-medium">
                amarazoeya
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="relative overflow-hidden">
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 w-full h-full -z-0 text-light-outline-variant dark:text-dark-outline-variant opacity-30"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path d="M-120 240 C260 110 620 400 980 220 C1220 100 1380 180 1560 120" stroke="currentColor" strokeWidth="1.25" />
          <path d="M-80 560 C320 420 680 680 1080 500 C1280 410 1420 480 1580 420" stroke="currentColor" strokeWidth="1.25" />
          <path d="M-100 820 C340 700 740 880 1140 740 C1320 680 1440 720 1560 680" stroke="currentColor" strokeWidth="1" />
        </svg>

        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* SIDEBAR */}
            <aside className="lg:col-span-4 flex flex-col gap-6">
              <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm">
                <h2 className="font-headline text-xl font-semibold mb-6">
                  Tahapan Pendaftaran
                </h2>

                <ol className="flex flex-col gap-5">
                  {steps.map((step, index) => {
                    const active = index === 5;

                    return (
                      <li
                        key={step.title}
                        className={`flex items-start gap-3 ${
                          active
                            ? "p-3 -mx-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-primary/30 dark:border-dark-primary/40"
                            : ""
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                            active
                              ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
                              : "bg-light-secondary text-light-on-secondary dark:bg-dark-tertiary dark:text-dark-on-tertiary"
                          }`}
                        >
                          {active ? (
                            <span className="text-xs font-semibold">6</span>
                          ) : (
                            <CheckIcon />
                          )}
                        </span>

                        <div>
                          <p
                            className={`text-sm font-semibold ${
                              active
                                ? "text-light-primary-hover dark:text-dark-primary"
                                : ""
                            }`}
                          >
                            {step.title}
                          </p>
                          <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* HELP */}
              <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm">
                <h3 className="font-title font-semibold text-base">
                  Butuh Bantuan?
                </h3>
                <p className="text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                  Ada pertanyaan soal hasil verifikasi atau jadwal? Hubungi tim kami via WhatsApp.
                </p>

                <a
                  href="https://wa.me/6285707210207"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 px-4 py-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant text-sm font-semibold transition-colors"
                >
                  <svg className="w-4 h-4 text-light-secondary dark:text-dark-secondary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.36.14 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.9 11.9 0 0 0 5.83 1.49h.01c6.58 0 11.94-5.36 11.94-11.94a11.86 11.86 0 0 0-3.51-8.43ZM12.09 21.8a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-3.71.97.99-3.62-.23-.37a9.87 9.87 0 0 1-1.52-5.24c0-5.45 4.44-9.89 9.89-9.89a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.89-9.9 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.67-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.1 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                  </svg>
                  Hubungi Kami
                </a>
              </div>
            </aside>

            {/* CONTENT */}
            <div className="lg:col-span-8">
              <div className="p-6 sm:p-8 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col gap-8">
                {/* TITLE */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-light-outline-variant dark:border-dark-outline-variant">
                  <div>
                    <h1 className="font-headline text-2xl font-bold">
                      Pendaftaran Diterima
                    </h1>
                    <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                      Selamat! Pendaftaranmu diterima admin. Kamu diundang interview pada jadwal berikut.
                    </p>
                  </div>

                  <span className="self-start sm:self-auto px-3 py-1.5 rounded-full bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary text-xs font-semibold shrink-0">
                    Langkah 6 dari 6
                  </span>
                </div>

                {/* ACCEPTED STATUS */}
                <div className="p-5 sm:p-6 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-secondary dark:border-dark-secondary flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-light-secondary text-light-on-secondary dark:bg-dark-tertiary dark:text-dark-on-tertiary flex items-center justify-center shrink-0">
                    <CheckIcon className="w-6 h-6" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-title font-semibold">
                        Selamat! Kamu Diterima &amp; Diundang Interview
                      </h2>
                      <span className="px-2.5 py-1 rounded-full bg-light-secondary text-light-on-secondary dark:bg-dark-tertiary dark:text-dark-on-tertiary text-xs font-semibold">
                        Diterima
                      </span>
                    </div>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                      #RK-2026-0418 • Daftar Kerja (UI/UX Designer) • Dikonfirmasi 02 Des 2026
                    </p>
                  </div>
                </div>

                {/* INTERVIEW INVITATION */}
                <section className="p-5 sm:p-6 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
                  <h2 className="font-title font-semibold text-base">
                    Undangan Interview
                  </h2>
                  <p className="text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                    Berkas lengkap dan sesuai kualifikasi. Admin mengundangmu untuk hadir pada sesi interview bersama tim HRD &amp; User Divisi UI/UX Rumah Magang.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant">
                    <div>
                      <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Tanggal Interview
                      </p>
                      <p className="text-sm font-medium mt-1">
                        Senin, 07 Desember 2026
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Jam Interview
                      </p>
                      <p className="text-sm font-medium mt-1">
                        10.00 – 11.00 WIB
                      </p>
                    </div>

                    <div className="sm:col-span-2">
                      <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Lokasi Interview
                      </p>
                      <p className="text-sm font-medium mt-1 leading-relaxed">
                        Trillium Office &amp; Residence, Lantai 2, Jl. Pemuda No. 108–116, Surabaya
                      </p>
                    </div>
                  </div>
                </section>

                {/* VERIFIED DOCUMENTS */}
                <section>
                  <h2 className="font-title font-semibold text-base mb-4">
                    Dokumen Terverifikasi
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {documents.map((document) => (
                      <div
                        key={document}
                        className="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3"
                      >
                        <span className="text-sm font-medium">
                          {document}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-light-secondary text-light-on-secondary dark:bg-dark-tertiary dark:text-dark-on-tertiary text-xs font-semibold shrink-0">
                          Valid
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* ACTIONS */}
                <div className="pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <Link
                    href="/beranda"
                    className="inline-flex justify-center px-6 py-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant text-sm font-semibold transition-colors"
                  >
                    Kembali ke Beranda
                  </Link>

                  <button
                    type="button"
                    onClick={handleConfirm}
                    disabled={confirmed}
                    className="px-7 py-3 rounded-lg bg-light-primary hover:bg-light-primary-hover text-white dark:bg-dark-primary dark:hover:bg-dark-primary-hover dark:text-dark-on-primary text-sm font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {confirmed ? "Kehadiran Dikonfirmasi" : "Konfirmasi Kehadiran"}
                  </button>
                </div>

                {confirmed && (
                  <p className="text-sm text-light-secondary dark:text-dark-secondary">
                    Konfirmasi berhasil ditampilkan di halaman ini. Fitur penyimpanan konfirmasi ke database belum dihubungkan.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        id="kontak"
        className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-light-outline-variant dark:border-dark-outline-variant">
            <div className="md:col-span-4">
              <div className="flex items-center gap-2">
                <Image
                  src="/images/logo-galeri-magang.png"
                  alt="Logo Rumah Magang"
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain"
                />
                <span className="font-title font-semibold">
                  Rumah Magang
                </span>
              </div>

              <p className="text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant mt-4 max-w-sm">
                Menghubungkanmu dengan program magang berkualitas, lowongan kerja terkurasi, mentor berpengalaman, dan komunitas yang mendukung pertumbuhanmu.
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold mb-4">Tautan</h3>
              <ul className="space-y-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li><Link href="/beranda" className="hover:underline">Beranda</Link></li>
                <li><Link href="/beranda#tahapan" className="hover:underline">Tentang</Link></li>
                <li><Link href="/beranda#program" className="hover:underline">Program</Link></li>
                <li><a href="#kontak" className="hover:underline">Event</a></li>
                <li><a href="#kontak" className="hover:underline">FAQ</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold mb-4">Layanan</h3>
              <ul className="space-y-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li><Link href="/daftar-magang" className="hover:underline">Daftar Magang</Link></li>
                <li><Link href="/daftar-kerja" className="hover:underline">Daftar Kerja</Link></li>
                <li><Link href="/beranda#tahapan" className="hover:underline">Keunggulan</Link></li>
                <li><Link href="/beranda#program" className="hover:underline">Testimoni</Link></li>
                <li><Link href="/beranda#program" className="hover:underline">Alumni</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold mb-4">Kontak</h3>
              <div className="space-y-2 text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <p>+62 857-0721-0207</p>
                <p>rumahmagangcorp@gmail.com</p>
                <p>
                  Trillium Office &amp; Residence, Lantai 2, Jl. Pemuda No. 108–116, Kecamatan Genteng, Surabaya, Jawa Timur 60271
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Trillium+Office+Residence+Surabaya"
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-3 text-xs font-semibold text-light-primary-hover dark:text-dark-primary hover:underline"
              >
                Lokasi Kami →
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              © 2026 Rumah Magang. Semua hak dilindungi.
            </span>
            <div className="flex items-center gap-6 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <a href="#kontak" className="hover:underline">Kebijakan Privasi</a>
              <a href="#kontak" className="hover:underline">Syarat &amp; Ketentuan</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
