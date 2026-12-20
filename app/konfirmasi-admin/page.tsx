
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const steps = [
  {
    title: "Login",
    description: "Masuk atau buat akun",
    status: "done",
  },
  {
    title: "Daftar Program / Lowongan",
    description: "Jalur pendaftaran dipilih",
    status: "done",
  },
  {
    title: "Pengisian Data",
    description: "Data diri dan dokumen terkirim",
    status: "done",
  },
  {
    title: "Konfirmasi Admin",
    description: "Admin sedang memverifikasi data",
    status: "active",
  },
  {
    title: "Menunggu Status",
    description: "Pantau hasil konfirmasi admin",
    status: "pending",
  },
  {
    title: "Selesai",
    description: "Pendaftaran siap diproses",
    status: "pending",
  },
];

const personalData = [
  ["Nama Lengkap", "Amara Zoeya Putri"],
  ["No. Identitas / NIK", "3578095408030002"],
  ["Jalur Pendaftaran", "Daftar Kerja • UI/UX Designer"],
  ["Pendidikan Terakhir", "D4 / S1"],
  ["Tanggal Lahir & Usia", "14 Agu 2003 (23 Tahun)"],
  ["Jenis Kelamin", "Perempuan"],
  ["Domisili", "Kota Surabaya"],
  ["No. Telepon / WhatsApp", "085707210207"],
];

const documents = [
  {
    name: "CV / Daftar Riwayat Hidup",
    file: "CV_AmaraZoeya.pdf",
    size: "1.2 MB",
  },
  {
    name: "KTP",
    file: "KTP_Amara.pdf",
    size: "480 KB",
  },
  {
    name: "KK",
    file: "KK_Keluarga.pdf",
    size: "620 KB",
  },
  {
    name: "Ijazah Terakhir",
    file: "Ijazah_S1_Amara.pdf",
    size: "890 KB",
  },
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

function UserIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m14.14-14.14-1.41 1.41" />
    </svg>
  ) : (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export default function KonfirmasiAdminPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    setDarkMode(savedTheme === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  function toggleTheme() {
    const nextTheme = !darkMode;
    setDarkMode(nextTheme);
    localStorage.setItem(
      "rumah-magang-theme",
      nextTheme ? "dark" : "light"
    );
  }

  const surface =
    "bg-white dark:bg-[#24211E] border border-[#E3DAD3] dark:border-[#3D3833]";

  const muted =
    "text-[#635D59] dark:text-[#B1AAA4]";

  const heading =
    "text-[#302C28] dark:text-[#F5F0EB]";

  const softSurface =
    "bg-[#F2E8DC] dark:bg-[#2C2824] border border-[#E3DAD3] dark:border-[#3D3833]";

  const navLink =
    "text-sm font-medium text-[#635D59] hover:text-[#A85F46] dark:text-[#B1AAA4] dark:hover:text-[#D97B5E] transition-colors";

  return (
    <div className="min-h-screen bg-[#F6ECE0] text-[#302C28] dark:bg-[#1A1816] dark:text-[#F5F0EB] font-[Inter,sans-serif] transition-colors duration-200">

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E3DAD3] dark:border-[#3D3833] bg-[#F6ECE0]/95 dark:bg-[#1A1816]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between gap-4">

          <Link href="/beranda" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 flex items-center justify-center">
              <img
                src="/images/logo-galeri-magang.png"
                alt="Logo Rumah Magang"
                className="w-full h-full object-contain"
              />
            </div>
            <span className={`font-semibold tracking-tight ${heading}`}>
              Rumah Magang
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/beranda" className={navLink}>
              Dashboard
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                className={`flex items-center gap-1 ${navLink}`}
              >
                Pendaftaran
                <svg
                  className={`w-4 h-4 transition-transform ${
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
                <div className={`absolute top-full left-0 mt-2 w-48 rounded-xl shadow-lg py-2 z-50 ${surface}`}>
                  <Link
                    href="/daftar-magang"
                    onClick={() => setDropdownOpen(false)}
                    className={`block px-4 py-2 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C] ${heading}`}
                  >
                    Daftar Magang
                  </Link>
                  <Link
                    href="/daftar-kerja"
                    onClick={() => setDropdownOpen(false)}
                    className={`block px-4 py-2 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C] ${heading}`}
                  >
                    Daftar Kerja
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/status-pendaftaran"
              className="text-sm font-semibold text-[#A85F46] dark:text-[#D97B5E]"
            >
              Status Seleksi
            </Link>

            <Link href="/absensi" className={navLink}>
              Absensi
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              aria-pressed={darkMode}
              className={`w-9 h-9 rounded-full flex items-center justify-center border ${surface} hover:opacity-80 transition`}
            >
              <ThemeIcon dark={darkMode} />
            </button>

            <Link
              href="/profil"
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-full border ${surface}`}
            >
              <span className="w-6 h-6 rounded-full bg-[#BA1A1A] text-white flex items-center justify-center">
                <UserIcon />
              </span>
              <span className="hidden sm:inline text-sm font-medium">
                amarazoeya
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden">
        {/* BACKGROUND DECORATION */}
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 w-full h-full -z-0 opacity-30 text-[#E3DAD3] dark:text-[#3D3833]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M-120 240 C260 110 620 400 980 220 C1220 100 1380 180 1560 120"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M-80 560 C320 420 680 680 1080 500 C1280 410 1420 480 1580 420"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M-100 820 C340 700 740 880 1140 740 C1320 680 1440 720 1560 680"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* SIDEBAR */}
            <aside className="lg:col-span-4 flex flex-col gap-6">

              {/* TAHAPAN */}
              <div className={`p-6 rounded-2xl shadow-sm flex flex-col gap-5 ${surface}`}>
                <h2 className={`text-xl font-semibold ${heading}`}>
                  Tahapan Pendaftaran
                </h2>

                <ol className="flex flex-col gap-4">
                  {steps.map((step, index) => (
                    <li
                      key={step.title}
                      className={`flex items-start gap-3 ${
                        step.status === "active"
                          ? "p-3 -mx-3 rounded-xl bg-[#F2E8DC] dark:bg-[#2C2824] border border-[#A85F46]/30 dark:border-[#D97B5E]/40"
                          : ""
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold ${
                          step.status === "done"
                            ? "bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02]"
                            : step.status === "active"
                            ? "bg-[#A85F46] text-white dark:bg-[#D97B5E] dark:text-[#1A1816]"
                            : "bg-[#E9E1DB] text-[#635D59] dark:bg-[#34302C] dark:text-[#B1AAA4]"
                        }`}
                      >
                        {step.status === "done" ? (
                          <CheckIcon />
                        ) : (
                          index + 1
                        )}
                      </span>

                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            step.status === "active"
                              ? "text-[#904C34] dark:text-[#D97B5E]"
                              : heading
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className={`text-xs mt-1 ${muted}`}>
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* BANTUAN */}
              <div className={`p-6 rounded-2xl shadow-sm flex flex-col gap-3 ${surface}`}>
                <h3 className={`font-semibold ${heading}`}>
                  Butuh Bantuan?
                </h3>

                <p className={`text-sm leading-relaxed ${muted}`}>
                  Jika ada data yang perlu diperbaiki saat verifikasi,
                  hubungi admin via WhatsApp.
                </p>

                <a
                  href="#kontak"
                  className={`mt-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold ${softSurface} hover:opacity-80 transition`}
                >
                  <svg
                    className="w-4 h-4 text-[#78845B]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Hubungi Kami
                </a>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <div className="lg:col-span-8">
              <div className={`p-5 sm:p-8 rounded-2xl shadow-sm flex flex-col gap-8 ${surface}`}>

                {/* PAGE HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-[#E3DAD3] dark:border-[#3D3833]">
                  <div>
                    <h1 className={`text-2xl font-bold ${heading}`}>
                      Konfirmasi Admin
                    </h1>
                    <p className={`text-sm mt-2 leading-relaxed ${muted}`}>
                      Data dan dokumenmu sudah terkirim dan sedang diperiksa
                      oleh tim admin.
                    </p>
                  </div>

                  <span className="self-start sm:self-center px-3 py-2 rounded-full bg-[#A85F46] text-white dark:bg-[#D97B5E] dark:text-[#1A1816] text-xs font-semibold whitespace-nowrap">
                    Langkah 4 dari 6
                  </span>
                </div>

                {/* STATUS BANNER */}
                <div className={`p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 border border-[#A85F46]/40 dark:border-[#D97B5E]/40 bg-[#F2E8DC] dark:bg-[#2C2824]`}>
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#A85F46]/15 text-[#904C34] dark:bg-[#D97B5E]/20 dark:text-[#D97B5E] flex items-center justify-center shrink-0">
                      <ClockIcon />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className={`font-semibold ${heading}`}>
                          Menunggu Konfirmasi Admin
                        </h2>
                        <span className="px-2.5 py-1 rounded-full bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02] text-xs font-medium">
                          Sedang Diverifikasi
                        </span>
                      </div>

                      <p className={`text-xs mt-2 ${muted}`}>
                        ID Pendaftaran{" "}
                        <strong className={heading}>#RM-2026-0418</strong>
                        {" "}• Dikirim 02 Des 2026, 06:25 WIB
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <p className={`text-xs ${muted}`}>Estimasi Proses</p>
                    <p className={`font-semibold mt-1 ${heading}`}>
                      1–3 Hari Kerja
                    </p>
                  </div>
                </div>

                {/* DATA DIRI */}
                <section className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className={`text-xl font-semibold ${heading}`}>
                      Ringkasan Data Diri
                    </h2>
                    <span className={`px-3 py-1.5 rounded-full text-xs border ${softSurface} ${muted}`}>
                      Mode Baca-Saja
                    </span>
                  </div>

                  {/* FOTO */}
                  <div className={`p-4 rounded-xl flex flex-col sm:flex-row sm:items-center gap-4 ${softSurface}`}>
                    <div className="w-20 h-24 rounded-lg bg-[#BA1A1A] text-white flex items-center justify-center shrink-0 overflow-hidden">
                      <UserIcon className="w-12 h-12" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className={`font-semibold text-sm ${heading}`}>
                          Foto Formal 4x6 (Background Merah)
                        </p>
                        <span className="px-2 py-1 rounded-full bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02] text-xs">
                          Foto Profil Aktif
                        </span>
                      </div>

                      <p className={`text-xs mt-2 ${muted}`}>
                        pas_foto_amarazoeya.jpg • Otomatis menjadi foto profil
                        akun dan dapat dibuka oleh admin.
                      </p>
                    </div>
                  </div>

                  {/* DATA GRID */}
                  <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 p-5 rounded-xl ${softSurface}`}>
                    {personalData.map(([label, value]) => (
                      <div key={label} className="flex flex-col gap-1">
                        <span className={`text-xs ${muted}`}>
                          {label}
                        </span>
                        <span className={`text-sm font-medium ${heading}`}>
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* DOKUMEN */}
                <section className="pt-6 border-t border-[#E3DAD3] dark:border-[#3D3833] flex flex-col gap-4">
                  <div>
                    <h2 className={`text-xl font-semibold ${heading}`}>
                      Status Dokumen Terkirim
                    </h2>
                    <p className={`text-sm mt-2 ${muted}`}>
                      Semua berkas sudah masuk ke antrean verifikasi admin.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {documents.map((document) => (
                      <div
                        key={document.name}
                        className={`p-4 rounded-xl flex items-center justify-between gap-3 ${softSurface}`}
                      >
                        <div className="min-w-0">
                          <p className={`text-sm font-semibold ${heading}`}>
                            {document.name}
                          </p>
                          <p className={`text-xs mt-1 truncate ${muted}`}>
                            {document.file} • {document.size}
                          </p>
                        </div>

                        <span className={`px-2.5 py-1.5 rounded-full text-xs font-medium shrink-0 border ${surface} ${heading}`}>
                          Menunggu Cek
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* CATATAN ADMIN */}
                <section className={`p-5 rounded-xl ${softSurface}`}>
                  <h3 className={`text-sm font-semibold ${heading}`}>
                    Catatan dari Admin
                  </h3>
                  <p className={`text-sm leading-relaxed mt-2 ${muted}`}>
                    Belum ada catatan tambahan. Jika ada dokumen yang perlu
                    diperbaiki atau jadwal wawancara, pesan dari admin akan
                    muncul di sini.
                  </p>
                </section>

                {/* ACTIONS */}
                <div className="pt-6 border-t border-[#E3DAD3] dark:border-[#3D3833] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href="/beranda"
                      className={`px-5 py-3 rounded-xl text-sm font-semibold border ${softSurface} hover:opacity-80 transition`}
                    >
                      Kembali ke Beranda
                    </Link>

                    <Link
                      href="/daftar-kerja"
                      className={`px-5 py-3 rounded-xl text-sm font-semibold border ${softSurface} hover:opacity-80 transition`}
                    >
                      Ubah Data
                    </Link>
                  </div>

                  <a
                    href="#kontak"
                    className="px-6 py-3 rounded-xl bg-[#A85F46] hover:bg-[#904C34] text-white dark:bg-[#D97B5E] dark:hover:bg-[#EB9679] dark:text-[#1A1816] text-sm font-semibold text-center transition"
                  >
                    Hubungi Admin
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        id="kontak"
        className="border-t border-[#E3DAD3] dark:border-[#3D3833] bg-[#F2E8DC] dark:bg-[#2C2824]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E3DAD3] dark:border-[#3D3833]">

            <div className="md:col-span-4 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <img
                  src="/images/logo-galeri-magang.png"
                  alt="Logo Rumah Magang"
                  className="w-9 h-9 object-contain"
                />
                <span className={`font-semibold ${heading}`}>
                  Rumah Magang
                </span>
              </div>

              <p className={`text-sm leading-relaxed ${muted}`}>
                Menghubungkanmu dengan program magang berkualitas, lowongan
                kerja terkurasi, mentor berpengalaman, dan komunitas yang
                mendukung pertumbuhanmu.
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className={`font-semibold text-sm mb-4 ${heading}`}>
                Tautan
              </h3>
              <ul className={`flex flex-col gap-3 text-sm ${muted}`}>
                <li><Link href="/beranda" className="hover:text-[#A85F46]">Beranda</Link></li>
                <li><Link href="/beranda#tahapan" className="hover:text-[#A85F46]">Tentang</Link></li>
                <li><Link href="/beranda#program" className="hover:text-[#A85F46]">Program</Link></li>
                <li><a href="#kontak" className="hover:text-[#A85F46]">Event</a></li>
                <li><a href="#kontak" className="hover:text-[#A85F46]">FAQ</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className={`font-semibold text-sm mb-4 ${heading}`}>
                Layanan
              </h3>
              <ul className={`flex flex-col gap-3 text-sm ${muted}`}>
                <li><Link href="/daftar-magang" className="hover:text-[#A85F46]">Daftar Magang</Link></li>
                <li><Link href="/daftar-kerja" className="hover:text-[#A85F46]">Daftar Kerja</Link></li>
                <li><Link href="/beranda#tahapan" className="hover:text-[#A85F46]">Keunggulan</Link></li>
                <li><Link href="/beranda#program" className="hover:text-[#A85F46]">Testimoni</Link></li>
                <li><Link href="/beranda#program" className="hover:text-[#A85F46]">Alumni</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4 flex flex-col gap-3">
              <h3 className={`font-semibold text-sm ${heading}`}>
                Kontak
              </h3>
              <p className={`text-sm ${muted}`}>
                +62 857-0721-0207
              </p>
              <p className={`text-sm ${muted}`}>
                rumahmagangcorp@gmail.com
              </p>
              <p className={`text-sm leading-relaxed ${muted}`}>
                Trillium Office & Residence, Lantai 2, Jl. Pemuda No. 108–116,
                Kecamatan Genteng, Surabaya, Jawa Timur 60271
              </p>
              <a
                href="#kontak"
                className="text-sm font-semibold text-[#904C34] dark:text-[#D97B5E] hover:underline self-start"
              >
                Lokasi Kami →
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className={`text-xs ${muted}`}>
              © 2026 Rumah Magang. Semua hak dilindungi.
            </span>

            <div className={`flex items-center gap-6 text-xs ${muted}`}>
              <a href="#kontak" className="hover:text-[#A85F46]">
                Kebijakan Privasi
              </a>
              <a href="#kontak" className="hover:text-[#A85F46]">
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
