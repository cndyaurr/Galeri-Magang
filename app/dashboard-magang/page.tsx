
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function DashboardMagangPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [fotoAbsen, setFotoAbsen] = useState<File | null>(null);
  const [fotoError, setFotoError] = useState("");
  const [absenStatus, setAbsenStatus] = useState(false);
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

const [showLoaMessage, setShowLoaMessage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    setDarkMode(savedTheme === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem(
      "rumah-magang-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  function handleFotoChange(file?: File) {
    setFotoError("");

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFotoError("File harus berupa gambar.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFotoError("Ukuran foto maksimal 5 MB.");
      return;
    }

    setFotoAbsen(file);
    setAbsenStatus(true);
  }

  const surface =
    "bg-white dark:bg-[#24211E] border border-[#E3DAD3] dark:border-[#3D3833]";
  const muted =
    "text-[#635D59] dark:text-[#B1AAA4]";
  const heading =
    "text-[#302C28] dark:text-[#F5F0EB]";
  const softSurface =
    "bg-[#F2E8DC] dark:bg-[#2C2824] border border-[#E3DAD3] dark:border-[#3D3833]";
  const primaryButton =
    "bg-[#A85F46] hover:bg-[#904C34] dark:bg-[#D97B5E] dark:hover:bg-[#EB9679] text-white dark:text-[#1A1816]";

  return (
    <div className="min-h-screen bg-[#F6ECE0] text-[#302C28] dark:bg-[#1A1816] dark:text-[#F5F0EB] font-[Inter,sans-serif] transition-colors">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E3DAD3] dark:border-[#3D3833] bg-[#F6ECE0]/95 dark:bg-[#1A1816]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
          <Link href="/beranda" className="flex items-center gap-2 shrink-0">
            <img
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              className="w-10 h-10 object-contain"
            />
            <span className={`font-semibold tracking-tight ${heading}`}>
              Rumah Magang
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link
              href="/beranda"
              className="font-semibold text-[#A85F46] dark:text-[#D97B5E]"
            >
              Dashboard
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                className={`flex items-center gap-1 ${muted} hover:${heading}`}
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
                <div className={`absolute top-full left-0 mt-3 w-48 rounded-xl shadow-lg py-2 ${surface}`}>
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

            <Link href="/status-pendaftaran" className={`${muted} hover:opacity-80`}>
              Status Seleksi
            </Link>
            <Link href="/absensi" className={`${muted} hover:opacity-80`}>
              Absensi
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              className={`w-9 h-9 rounded-full flex items-center justify-center border ${surface}`}
            >
              {darkMode ? "☀" : "☾"}
            </button>

            <Link
              href="/profil"
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-full border ${surface}`}
            >
              <span className="w-6 h-6 rounded-full bg-[#BA1A1A] text-white flex items-center justify-center text-xs">
                A
              </span>
              <span className={`hidden sm:inline text-sm ${heading}`}>
                {userName.toLowerCase().replace(/\s+/g, "")}
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden">
        {/* DEKORASI BACKGROUND */}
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
            {/* SIDEBAR PROFIL */}
            <aside className="lg:col-span-4 flex flex-col gap-6">
              <div className={`p-6 rounded-2xl shadow-sm flex flex-col gap-4 ${surface}`}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#BA1A1A] text-white flex items-center justify-center text-2xl">
                    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h2 className={`font-semibold truncate ${heading}`}>
                      {userName}
                    </h2>
                    <p className={`text-xs ${muted}`}>#RM-2026-0418</p>
                  </div>
                </div>

                <div className="border-t border-[#E3DAD3] dark:border-[#3D3833] pt-4 space-y-3">
                  <div className="flex justify-between items-center gap-2">
                    <span className={`text-sm ${muted}`}>Status</span>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02]">
                      Aktif Magang
                    </span>
                  </div>

                  <Info label="Divisi" value="UI/UX Design" />
                  <Info label="Nama Pembimbing" value="Raka Pratama, S.Ds." />
                  <Info
                    label="Durasi Magang"
                    value="3 Bulan (14 Des 2026 – 14 Mar 2027)"
                  />
                </div>
              </div>

              {/* PUSAT BANTUAN */}
              <div className={`p-6 rounded-2xl shadow-sm flex flex-col gap-3 ${surface}`}>
                <h3 className={`font-semibold ${heading}`}>Pusat Bantuan</h3>
                <p className={`text-sm leading-relaxed ${muted}`}>
                  Butuh konfirmasi administrasi atau kendala absensi? Hubungi
                  tim admin Rumah Magang pada jam kerja.
                </p>
                <a
                  href="#kontak"
                  className={`mt-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#E3DAD3] dark:border-[#3D3833] text-sm font-semibold ${softSurface}`}
                >
                  <span>☎</span>
                  Hubungi Admin
                </a>
              </div>
            </aside>

            {/* KONTEN UTAMA */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              {/* RINGKASAN MAGANG */}
              <section className={`p-6 sm:p-8 rounded-2xl shadow-sm flex flex-col gap-6 ${surface}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E3DAD3] dark:border-[#3D3833]">
                  <div>
                    <h1 className={`text-2xl font-bold ${heading}`}>
                      Dashboard Magang
                    </h1>
                    <p className={`text-sm mt-2 ${muted}`}>
                      Pantau masa magang, absensi harian, dan kelengkapan
                      dokumen resmi Anda.
                    </p>
                  </div>
                  <span className="self-start sm:self-auto px-3 py-1.5 rounded-full bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02] text-xs font-semibold whitespace-nowrap">
                    Hari ke-19 / 90
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <SummaryTile
                    label="Nama Peserta"
                    value={userName}
                    description="Divisi UI/UX Design"
                  />
                  <SummaryTile
                    label="Nama Pembimbing"
                    value="Raka Pratama, S.Ds."
                    description="Mentor Lapangan"
                  />
                  <SummaryTile
                    label="Durasi Magang"
                    value="3 Bulan (90 Hari)"
                    description="14 Des 2026 – 14 Mar 2027"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between gap-3 text-xs">
                    <span className={muted}>Progres Durasi Magang</span>
                    <span className={`font-semibold ${heading}`}>21% Berjalan</span>
                  </div>
                  <div className={`w-full h-2 rounded-full overflow-hidden ${softSurface}`}>
                    <div className="h-full w-[21%] rounded-full bg-[#78845B] dark:bg-[#8B9A6D]" />
                  </div>
                </div>
              </section>

              {/* ABSENSI HARI INI */}
              <section className={`p-6 sm:p-8 rounded-2xl shadow-sm flex flex-col gap-4 ${surface}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className={`text-xl font-bold ${heading}`}>
                        Absensi Hari Ini
                      </h2>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          absenStatus
                            ? "bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02]"
                            : "bg-[#A85F46] text-white dark:bg-[#D97B5E] dark:text-[#1A1816]"
                        }`}
                      >
                        {absenStatus ? "Sudah Absen Masuk" : "Belum Absen"}
                      </span>
                    </div>
                    <p className={`text-xs mt-2 ${muted}`}>
                      Rabu, 2 Desember 2026 • 18 Hari Hadir tercatat bulan ini
                    </p>
                  </div>

                  <label
                    htmlFor="quick-foto"
                    className={`${primaryButton} cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold`}
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                    {fotoAbsen ? "Foto Dipilih" : "Unggah Foto Absen"}
                    <input
                      ref={fileInputRef}
                      id="quick-foto"
                      type="file"
                      accept="image/*"
                      capture="user"
                      className="sr-only"
                      onChange={(event) =>
                        handleFotoChange(event.target.files?.[0])
                      }
                    />
                  </label>
                </div>

                {fotoError && (
                  <p className="text-sm text-red-600">{fotoError}</p>
                )}

                {fotoAbsen && (
                  <div className={`rounded-lg p-3 text-sm ${softSurface}`}>
                    Foto terpilih: <strong>{fotoAbsen.name}</strong>
                    <p className={`text-xs mt-1 ${muted}`}>
                      Foto belum dikirim ke server. Integrasi API absensi
                      diperlukan agar kehadiran tersimpan.
                    </p>
                  </div>
                )}
              </section>

              {/* DOKUMEN MAGANG */}
              <section className={`p-6 sm:p-8 rounded-2xl shadow-sm flex flex-col gap-6 ${surface}`}>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E3DAD3] dark:border-[#3D3833]">
                  <h2 className={`text-xl font-bold ${heading}`}>
                    Dokumen Magang
                  </h2>
                  <span className={`px-3 py-1 rounded-full text-xs border ${softSurface}`}>
                    2 Dokumen
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                  {/* LOA */}
                  <div className={`p-5 rounded-xl flex flex-col justify-between gap-6 ${softSurface}`}>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className={`font-semibold ${heading}`}>
                          LOA Magang
                        </h3>
                        <span className="px-2.5 py-1 rounded-full bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02] text-xs font-semibold whitespace-nowrap">
                          Siap Diunduh
                        </span>
                      </div>
                      <p className={`text-sm leading-relaxed ${muted}`}>
                        Surat resmi penerimaan magang (Letter of Acceptance)
                        telah diterbitkan dan ditandatangani. Anda dapat
                        mengunduh file PDF.
                      </p>
                      <p className={`text-xs ${muted}`}>
                        No. #DOC-LOA-0418 • Terbit 12 Des 2026
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowLoaMessage(true)}
                      className={`${primaryButton} w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold`}
                    >
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      Download LOA (PDF)
                    </button>

                    {showLoaMessage && (
                      <p className="text-xs text-[#A85F46] dark:text-[#D97B5E]">
                        File LOA belum dihubungkan. Admin perlu menyediakan
                        dokumen PDF terlebih dahulu.
                      </p>
                    )}
                  </div>

                  {/* SERTIFIKAT */}
                  <div className={`p-5 rounded-xl flex flex-col justify-between gap-6 ${softSurface}`}>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className={`font-semibold ${heading}`}>
                          Sertifikat Magang
                        </h3>
                        <span className={`px-2.5 py-1 rounded-full text-xs border ${surface} ${muted}`}>
                          🔒 Terkunci
                        </span>
                      </div>
                      <p className={`text-sm leading-relaxed ${muted}`}>
                        Sertifikat belum dapat dibuka hingga durasi magang
                        selesai dan dikonfirmasi admin untuk proses TTD serta
                        kelengkapan dokumen.
                      </p>
                      <div className={`text-xs space-y-2 ${muted}`}>
                        <p>• Durasi magang selesai (14 Mar 2027)</p>
                        <p>• Konfirmasi admin &amp; TTD pimpinan</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled
                      className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold cursor-not-allowed opacity-70 ${surface} ${muted}`}
                    >
                      🔒 Belum Dapat Dibuka
                    </button>
                  </div>
                </div>
              </section>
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
            <div className="md:col-span-4 space-y-4">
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

            <FooterColumn
              title="Tautan"
              links={[
                ["Beranda", "/beranda"],
                ["Tentang", "/beranda#tahapan"],
                ["Program", "/beranda#program"],
                ["Event", "#kontak"],
                ["FAQ", "#kontak"],
              ]}
            />

            <FooterColumn
              title="Layanan"
              links={[
                ["Daftar Magang", "/daftar-magang"],
                ["Daftar Kerja", "/daftar-kerja"],
                ["Keunggulan", "/beranda#tahapan"],
                ["Testimoni", "/beranda#program"],
                ["Alumni", "/beranda#program"],
              ]}
            />

            <div className="md:col-span-4 space-y-3">
              <h3 className={`font-semibold ${heading}`}>Kontak</h3>
              <p className={`text-sm ${muted}`}>+62 857-0721-0207</p>
              <p className={`text-sm ${muted}`}>
                rumahmagangcorp@gmail.com
              </p>
              <p className={`text-sm leading-relaxed ${muted}`}>
                Trillium Office &amp; Residence, Lantai 2, Jl. Pemuda No.
                108–116, Kecamatan Genteng, Surabaya, Jawa Timur 60271
              </p>
              <a
                href="#kontak"
                className="text-sm font-semibold text-[#904C34] dark:text-[#D97B5E]"
              >
                Lokasi Kami →
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className={`text-xs ${muted}`}>
              © 2026 Rumah Magang. Semua hak dilindungi.
            </span>
            <div className="flex items-center gap-6 text-xs">
              <a href="#kontak" className={muted}>
                Kebijakan Privasi
              </a>
              <a href="#kontak" className={muted}>
                Syarat &amp; Ketentuan
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
        {label}
      </span>
      <span className="text-sm text-[#302C28] dark:text-[#F5F0EB]">
        {value}
      </span>
    </div>
  );
}

function SummaryTile({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="p-4 rounded-xl bg-[#F2E8DC] dark:bg-[#2C2824] border border-[#E3DAD3] dark:border-[#3D3833] flex flex-col gap-2">
      <span className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
        {label}
      </span>
      <span className="text-sm font-semibold text-[#302C28] dark:text-[#F5F0EB]">
        {value}
      </span>
      <span className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
        {description}
      </span>
    </div>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div className="md:col-span-2 flex flex-col gap-3">
      <h3 className="font-semibold text-[#302C28] dark:text-[#F5F0EB]">
        {title}
      </h3>
      <ul className="flex flex-col gap-2">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link
              href={href}
              className="text-sm text-[#635D59] dark:text-[#B1AAA4] hover:text-[#A85F46] dark:hover:text-[#D97B5E]"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
