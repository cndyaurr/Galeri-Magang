
"use client";

import { sendProfile } from "@/lib/profile-client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

const inputClass =
  "w-full px-4 py-2.5 rounded-lg bg-light-surface-container-low text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:border-dark-outline-variant dark:focus:border-dark-primary dark:focus:ring-dark-primary font-body text-sm transition-colors";

const labelClass =
  "flex flex-col gap-2 w-full text-sm font-medium text-light-on-surface dark:text-dark-on-surface";

const EDITABLE = ["domisili", "telepon", "pembimbing", "teleponPembimbing"];

function Field({
  label,
  value,
  type = "text",
  name,
}: {
  label: string;
  value: string;
  type?: string;
  name: string;
}) {
  return (
    <label className={labelClass}>
      <span>{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={value}
        disabled={!EDITABLE.includes(name)}
        className={inputClass}
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  value,
  options,
}: {
  label: string;
  name: string;
  value: string;
  options: string[];
}) {
  return (
    <label className={labelClass}>
      <span>{label}</span>
      <select name={name} disabled defaultValue={value} className={inputClass}>
        {[...new Set([value, ...options])].map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function ProfilPage() {
  const [dark, setDark] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState(false);
  const [p, setP] = useState<Record<string, string | null>>({});
  const [passwordFeedback, setPasswordFeedback] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleLogout() {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout gagal.");
      }

      window.location.assign("/login");
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
      window.alert("Tidak dapat logout. Silakan coba kembali.");
    }
  }

  useEffect(() => {
    const saved = localStorage.getItem("rumah-magang-theme");
    setDark(saved === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("rumah-magang-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    fetch("/api/profile", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then(setP)
      .catch(() => window.alert("Gagal memuat profil. Muat ulang halaman."));
  }, []);

  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    const result = await sendProfile("PATCH", body);
    if (result.ok) {
      setP((previous) => ({ ...previous, ...(body as Record<string, string>) }));
      setProfileFeedback(true);
    } else window.alert(result.message);
  }

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordFeedback("");

    if (newPassword.length < 8) {
      setPasswordFeedback("Password baru minimal 8 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordFeedback("Konfirmasi password baru tidak cocok.");
      return;
    }

    const result = await sendProfile("POST", { currentPassword, newPassword });
    setPasswordFeedback(result.message);
    if (result.ok) {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  }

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
            <span className="font-title font-semibold tracking-tight">
              Rumah Magang
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              href="/beranda"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary"
            >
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
                <svg
                  className={`w-4 h-4 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="m6 9 6 6 6-6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full mt-3 w-48 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-lg py-2 z-50">
                  <Link
                    onClick={() => setDropdownOpen(false)}
                    href="/daftar-magang"
                    className="block px-4 py-2 text-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                  >
                    Daftar Magang
                  </Link>
                  <Link
                    onClick={() => setDropdownOpen(false)}
                    href="/daftar-kerja"
                    className="block px-4 py-2 text-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                  >
                    Daftar Kerja
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/magang-status-pendaftaran"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary"
            >
              Status Seleksi
            </Link>
            <Link
              href="/absensi"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary"
            >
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

            <Link
              href="#profil-magang"
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-full border border-light-primary dark:border-dark-primary bg-light-surface-container dark:bg-dark-surface-container"
            >
              <span className="w-6 h-6 rounded-full bg-light-primary dark:bg-dark-primary text-white flex items-center justify-center text-xs">
                A
              </span>
              <span className="hidden sm:inline text-sm font-medium">
                amarazoeya
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative">
        <section
          id="profil-magang"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* SIDEBAR PROFIL */}
            <aside className="lg:col-span-4 flex flex-col gap-6">
              <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-light-primary text-white dark:bg-dark-primary flex items-center justify-center font-headline text-xl shrink-0">
                    {p.nama?.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-title font-semibold truncate">
                      {p.nama}
                    </h2>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                      {p.id ? `#RM-${p.id}` : "Belum mendaftar"}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Status Program
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-light-secondary text-white dark:bg-dark-tertiary dark:text-dark-on-tertiary text-xs font-semibold">
                      {p.status ?? "-"}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Divisi Penempatan
                    </p>
                    <p className="text-sm mt-1">{p.programStudi ?? "-"}</p>
                  </div>

                  <div>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Pembimbing Lapangan
                    </p>
                    <p className="text-sm mt-1">{p.pembimbing ?? "-"}</p>
                  </div>

                  <div>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Durasi Magang
                    </p>
                    <p className="text-sm mt-1">
                      {p.tanggalMulai ? `${p.tanggalMulai} s.d. ${p.tanggalSelesai}` : "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* PENGATURAN AKUN */}
              <div className="p-6 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col gap-3">
                <h3 className="font-title font-semibold">
                  Pengaturan Akun
                </h3>

                <button
                  type="button"
                  onClick={() => {
                    setPasswordOpen(true);
                    setPasswordFeedback("");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-light-surface-container-low hover:bg-light-surface-variant dark:bg-dark-surface-container-low dark:hover:bg-dark-surface-variant border border-light-outline-variant dark:border-dark-outline-variant text-sm font-medium text-left transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-light-primary dark:text-dark-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Ganti Password
                </button>

                <button type="button" onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-light-surface-container-low hover:bg-error/10 dark:bg-dark-surface-container-low dark:hover:bg-error/20 border border-light-outline-variant dark:border-dark-outline-variant text-error dark:text-red-300 text-sm font-medium transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" x2="9" y1="12" y2="12" />
                  </svg>
                  Keluar
                </button>
              </div>
            </aside>

            {/* FORM PROFIL */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              <form
                key={JSON.stringify(p)}
                onSubmit={handleProfileSubmit}
                className="p-6 sm:p-8 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col gap-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-light-outline-variant dark:border-dark-outline-variant">
                  <div>
                    <h1 className="font-headline text-2xl font-bold">
                      Profil Peserta Magang
                    </h1>
                    <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                      Data diri yang Anda isi saat pendaftaran magang.
                    </p>
                  </div>
                  <span className="self-start sm:self-auto px-3 py-1.5 rounded-full bg-light-secondary text-white dark:bg-dark-tertiary dark:text-dark-on-tertiary text-xs font-semibold">
                    Akun Terverifikasi
                  </span>
                </div>

                {profileFeedback && (
                  <div
                    role="status"
                    className="p-3 rounded-lg bg-light-secondary/15 dark:bg-dark-tertiary/15 border border-light-secondary dark:border-dark-tertiary text-sm"
                  >
                    Data berhasil divalidasi. Penyimpanan permanen belum
                    terhubung ke database.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="Nama Lengkap"
                    name="nama"
                    value={p.nama ?? ""}
                  />
                  <Field
                    label="No. Identitas / NIK"
                    name="nik"
                    value={p.nik ?? ""}
                  />
                  <Field
                    label="Tanggal Lahir"
                    name="tanggalLahir"
                    type="date"
                    value={p.tanggalLahir ?? ""}
                  />
                  <Field
                    label="Jurusan"
                    name="jurusan"
                    value={p.jurusan ?? ""}
                  />
                  <div className="sm:col-span-2">
                    <Field
                      label="Universitas / Asal Sekolah"
                      name="institusi"
                      value={p.institusi ?? ""}
                    />
                  </div>

                  <SelectField
                    label="Jenis Kelamin"
                    name="jenisKelamin"
                    value={p.gender ?? ""}
                    options={["Laki-laki", "Perempuan"]}
                  />
                  <SelectField
                    label="Semester / Kelas"
                    name="semester"
                    value={p.semester ?? ""}
                    options={[
                      "Semester 5",
                      "Semester 6",
                      "Semester 7",
                      "Kelas XII",
                    ]}
                  />
                  <Field
                    label="Domisili"
                    name="domisili"
                    value={p.domisili ?? ""}
                  />
                  <Field
                    label="No. Telepon / HP"
                    name="telepon"
                    type="tel"
                    value={p.telepon ?? ""}
                  />
                  <Field
                    label="Dosen / Guru Pembimbing"
                    name="pembimbing"
                    value={p.pembimbing ?? ""}
                  />
                  <Field
                    label="No. Telepon Dosen / Guru Pembimbing"
                    name="teleponPembimbing"
                    type="tel"
                    value={p.teleponPembimbing ?? ""}
                  />

                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-medium">
                      Durasi Magang - Mulai
                    </span>
                    <input
                      type="date"
                      name="tanggalMulai"
                      defaultValue={p.tanggalMulai ?? ""}
                      disabled
                      className={inputClass}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-medium">
                      Durasi Magang - Sampai dengan
                    </span>
                    <input
                      type="date"
                      name="tanggalSelesai"
                      defaultValue={p.tanggalSelesai ?? ""}
                      disabled
                      className={inputClass}
                    />
                  </div>

                  <SelectField
                    label="Pilihan Program Studi"
                    name="programStudi"
                    value={p.programStudi ?? ""}
                    options={[
                      "Hubungan Internasional",
                      "Sastra Inggris",
                      "Administrasi Bisnis",
                      "Ilmu Komunikasi",
                      "Hukum",
                      "Psikologi",
                      "Bisnis Digital",
                      "Informatika",
                      "Manajemen",
                      "Akuntansi",
                    ]}
                  />
                </div>

                <div className="flex justify-end pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-light-primary hover:bg-light-primary-hover text-white dark:bg-dark-primary dark:hover:bg-dark-primary-hover dark:text-dark-on-primary font-semibold text-sm transition-colors"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>

              {/* FORM GANTI PASSWORD */}
              {passwordOpen && (
                <form
                  onSubmit={handlePasswordSubmit}
                  className="p-6 sm:p-8 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col gap-5"
                >
                  <div className="pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
                    <h2 className="font-headline text-xl font-semibold">
                      Ganti Password
                    </h2>
                    <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                      Perbarui password akun Anda untuk menjaga keamanan.
                    </p>
                  </div>

                  {passwordFeedback && (
                    <div
                      role="status"
                      className="p-3 rounded-lg bg-light-secondary/15 dark:bg-dark-tertiary/15 border border-light-secondary dark:border-dark-tertiary text-sm"
                    >
                      {passwordFeedback}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className={labelClass}>
                      <span>Password Saat Ini</span>
                      <input
                        type="password"
                        required
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Password saat ini"
                        className={inputClass}
                      />
                    </label>

                    <label className={labelClass}>
                      <span>Password Baru</span>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Min. 8 karakter"
                        className={inputClass}
                      />
                    </label>

                    <label className={labelClass}>
                      <span>Konfirmasi Password Baru</span>
                      <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Ulangi password baru"
                        className={inputClass}
                      />
                    </label>
                  </div>

                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPasswordOpen(false);
                        setPasswordFeedback("");
                      }}
                      className="px-5 py-2.5 rounded-lg bg-light-surface-container-low hover:bg-light-surface-variant dark:bg-dark-surface-container-low dark:hover:bg-dark-surface-variant border border-light-outline-variant dark:border-dark-outline-variant text-sm font-medium"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-light-primary hover:bg-light-primary-hover text-white dark:bg-dark-primary dark:hover:bg-dark-primary-hover dark:text-dark-on-primary text-sm font-semibold"
                    >
                      Simpan Password
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              className="w-9 h-9 object-contain"
            />
            <span className="font-semibold">Rumah Magang</span>
          </div>
          <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            © 2026 Rumah Magang. Semua hak dilindungi.
          </p>
        </div>
      </footer>
    </div>
  );
}
