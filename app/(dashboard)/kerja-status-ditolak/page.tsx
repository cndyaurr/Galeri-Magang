
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4" aria-hidden="true">
    <path d="m20 6-11 11-5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6" aria-hidden="true">
    <path d="m18 6-12 12M6 6l12 12" strokeLinecap="round" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const steps = [
  ["Login", "Masuk atau buat akun"],
  ["Daftar Program / Lowongan", "Jalur pendaftaran dipilih"],
  ["Pengisian Data", "Data diri dan dokumen terkirim"],
  ["Konfirmasi Admin", "Verifikasi selesai"],
  ["Menunggu Status", "Hasil keputusan tersedia"],
];

export default function KerjaStatusDitolakPage() {
  const [dark, setDark] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    setDark(savedTheme === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("rumah-magang-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface font-body antialiased transition-colors duration-150">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-light-surface/95 dark:bg-dark-surface/95 border-b border-light-outline-variant dark:border-dark-outline-variant backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between gap-4">
          <Link href="/beranda" className="flex items-center gap-2 shrink-0">
            <img
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              className="w-10 h-10 object-contain"
            />
            <span className="font-title font-semibold text-base tracking-tight">
              Rumah Magang
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/beranda" className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary">
              Dashboard
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                className="flex items-center gap-1 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary"
              >
                Pendaftaran
                <svg className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full mt-3 w-48 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-lg py-2 z-50">
                  <Link onClick={() => setDropdownOpen(false)} href="/daftar-magang" className="block px-4 py-2 text-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant">
                    Daftar Magang
                  </Link>
                  <Link onClick={() => setDropdownOpen(false)} href="/daftar-kerja" className="block px-4 py-2 text-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant">
                    Daftar Kerja
                  </Link>
                </div>
              )}
            </div>

            <Link href="/kerja-status-ditolak" className="text-light-primary-hover dark:text-dark-primary">
              Status Seleksi
            </Link>
            <Link href="/absensi" className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary">
              Absensi
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDark(!dark)}
              aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              aria-pressed={dark}
              className="w-9 h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center hover:opacity-75"
            >
              {dark ? "☀️" : "🌙"}
            </button>

            <Link href="/profil-kerja" className="flex items-center gap-2 px-2.5 py-1.5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container">
              <span className="w-6 h-6 rounded-full bg-error text-white flex items-center justify-center text-xs">
                A
              </span>
              <span className="hidden sm:inline text-sm font-medium">amarazoeya</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden">


        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* SIDEBAR */}
            <aside className="lg:col-span-4 flex flex-col gap-6">
              <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm">
                <h2 className="font-headline text-xl font-semibold mb-6">
                  Tahapan Pendaftaran
                </h2>

                <ol className="flex flex-col gap-5">
                  {steps.map(([title, description]) => (
                    <li key={title} className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-light-secondary dark:bg-dark-tertiary text-white flex items-center justify-center shrink-0">
                        <CheckIcon />
                      </span>
                      <div>
                        <p className="font-semibold text-sm">{title}</p>
                        <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                          {description}
                        </p>
                      </div>
                    </li>
                  ))}

                  <li className="flex items-start gap-3 p-2 -mx-2 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-error/40">
                    <span className="w-7 h-7 rounded-full bg-error text-white flex items-center justify-center shrink-0 text-xs font-semibold">
                      6
                    </span>
                    <div>
                      <p className="font-semibold text-sm">Selesai</p>
                      <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                        Pendaftaran ditolak
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              {/* HELP CARD */}
              <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm">
                <h3 className="font-semibold mb-2">Butuh Bantuan?</h3>
                <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                  Ingin konsultasi soal lowongan lain yang sesuai? Hubungi tim kami via WhatsApp.
                </p>
                <a
                  href="https://wa.me/6285707210207"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 px-4 py-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:opacity-80 text-sm font-semibold"
                >
                  <PhoneIcon />
                  Hubungi Kami
                </a>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <div className="lg:col-span-8">
              <div className="p-6 sm:p-8 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col gap-8">
                {/* PAGE TITLE */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-light-outline-variant dark:border-dark-outline-variant">
                  <div>
                    <h1 className="font-headline text-2xl font-bold">
                      Status Pendaftaran
                    </h1>
                    <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                      Berikut hasil verifikasi admin untuk pendaftaranmu di Rumah Magang.
                    </p>
                  </div>
                  <span className="self-start px-3 py-1.5 rounded-full bg-error text-white text-xs font-semibold">
                    Ditolak
                  </span>
                </div>

                {/* REJECTION STATUS */}
                <div className="flex flex-col gap-6">
                  <div className="p-5 sm:p-6 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-error flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-error text-white flex items-center justify-center shrink-0">
                      <CloseIcon />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-semibold text-base">
                          Mohon Maaf, Pendaftaranmu Belum Dapat Diterima
                        </h2>
                        <span className="px-2.5 py-1 rounded-full bg-error text-white text-xs font-semibold">
                          Ditolak
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                        #RM-2026-0418 • Daftar Kerja (UI/UX Designer) • Dikonfirmasi 02 Des 2026
                      </p>
                    </div>
                  </div>

                  {/* ADMIN NOTE */}
                  <div className="p-5 sm:p-6 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
                    <h3 className="font-semibold mb-3">
                      Catatan dari Admin
                    </h3>
                    <p className="text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Mohon maaf, pendaftaranmu untuk posisi UI/UX Designer pada periode ini belum dapat kami terima karena kuota sudah terpenuhi. Terima kasih sudah melamar, dan silakan coba lagi pada lowongan lain yang tersedia.
                    </p>
                  </div>

                  {/* ACTIONS */}
                  <div className="pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <Link
                      href="/beranda"
                      className="px-6 py-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:opacity-80 text-center font-semibold text-sm"
                    >
                      Kembali ke Beranda
                    </Link>

                    <Link
                      href="/lowongan-kerja"
                      className="px-7 py-3 rounded-lg bg-light-primary hover:bg-light-primary-hover dark:bg-dark-primary dark:hover:bg-dark-primary-hover text-white dark:text-dark-on-primary text-center font-semibold text-sm transition-colors"
                    >
                      Lihat Lowongan Lain
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="kontak" className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-light-outline-variant dark:border-dark-outline-variant">
            <div className="md:col-span-4 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <img
                  src="/images/logo-galeri-magang.png"
                  alt="Logo Rumah Magang"
                  className="w-9 h-9 object-contain"
                />
                <span className="font-semibold">Rumah Magang</span>
              </div>
              <p className="text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Menghubungkanmu dengan program magang berkualitas, lowongan kerja terkurasi, mentor berpengalaman, dan komunitas yang mendukung pertumbuhanmu.
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-semibold mb-4">Tautan</h3>
              <ul className="space-y-2 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li><Link href="/beranda" className="hover:underline">Beranda</Link></li>
                <li><Link href="/beranda#tahapan" className="hover:underline">Tentang</Link></li>
                <li><Link href="/beranda#program" className="hover:underline">Program</Link></li>
                <li><a href="#kontak" className="hover:underline">Event</a></li>
                <li><a href="#kontak" className="hover:underline">FAQ</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-semibold mb-4">Layanan</h3>
              <ul className="space-y-2 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li><Link href="/daftar-magang" className="hover:underline">Daftar Magang</Link></li>
                <li><Link href="/daftar-kerja" className="hover:underline">Daftar Kerja</Link></li>
                <li><Link href="/beranda#tahapan" className="hover:underline">Keunggulan</Link></li>
                <li><Link href="/beranda#program" className="hover:underline">Testimoni</Link></li>
                <li><Link href="/beranda#program" className="hover:underline">Alumni</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-semibold mb-4">Kontak</h3>
              <div className="space-y-2 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <p>+62 857-0721-0207</p>
                <p>rumahmagangcorp@gmail.com</p>
                <p className="leading-relaxed">
                  Trillium Office &amp; Residence, Lantai 2, Jl. Pemuda No. 108–116, Kecamatan Genteng, Surabaya, Jawa Timur 60271
                </p>
                <a href="#kontak" className="inline-block text-light-primary-hover dark:text-dark-primary font-semibold hover:underline">
                  Lokasi Kami →
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>© 2026 Rumah Magang. Semua hak dilindungi.</span>
            <div className="flex gap-6">
              <a href="#kontak" className="hover:underline">Kebijakan Privasi</a>
              <a href="#kontak" className="hover:underline">Syarat &amp; Ketentuan</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
