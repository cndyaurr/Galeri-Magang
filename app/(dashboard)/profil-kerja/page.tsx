
"use client";

import { sendProfile } from "@/lib/profile-client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

const inputClass =
  "w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low px-4 py-3 text-sm text-light-on-surface outline-none transition focus:border-light-primary focus:ring-1 focus:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:focus:border-dark-primary dark:focus:ring-dark-primary";

const labelClass =
  "mb-2 block text-sm font-semibold text-light-on-surface dark:text-dark-on-surface";

const initialProfile = {
  nama: "", nik: "", tanggalLahir: "", lowongan: "", pendidikan: "",
  gender: "", usia: "", domisili: "", telepon: "",
};

export default function ProfilKerjaPage() {
  const [dark, setDark] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [profile, setProfile] = useState(initialProfile);
  const [profileFeedback, setProfileFeedback] = useState("");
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
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    setDark(savedTheme === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("rumah-magang-theme", dark ? "dark" : "light");
  }, [dark]);

  function updateProfile(
    field: keyof typeof initialProfile,
    value: string
  ) {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
    setProfileFeedback("");
  }

  useEffect(() => {
    fetch("/api/profile", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) =>
        setProfile((previous) => {
          const next = { ...previous };
          for (const key of Object.keys(next) as (keyof typeof next)[]) {
            next[key] = String(data[key] ?? "");
          }
          return next;
        }),
      )
      .catch(() => window.alert("Gagal memuat profil. Muat ulang halaman."));
  }, []);

  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileFeedback((await sendProfile("PATCH", profile)).message);
  }

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordFeedback("Semua kolom password wajib diisi.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordFeedback("Password baru minimal 8 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordFeedback("Konfirmasi password tidak sama.");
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
    <div className="min-h-screen bg-light-surface font-body text-light-on-surface transition-colors dark:bg-dark-surface dark:text-dark-on-surface">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface/95 backdrop-blur dark:border-dark-outline-variant dark:bg-dark-surface/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/beranda" className="flex shrink-0 items-center gap-2">
            <img
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              className="h-10 w-10 object-contain"
            />
            <span className="font-display text-base font-bold tracking-tight">
              Rumah Magang
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link
              href="/beranda"
              className="text-light-on-surface-variant transition hover:text-light-primary dark:text-dark-on-surface-variant"
            >
              Dashboard
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                className="flex items-center gap-1 text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant"
              >
                Pendaftaran
                <span className={dropdownOpen ? "rotate-180" : ""}>⌄</span>
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full z-50 mt-3 w-48 rounded-xl border border-light-outline-variant bg-light-surface-container py-2 shadow-lg dark:border-dark-outline-variant dark:bg-dark-surface-container">
                  <Link
                    href="/daftar-magang"
                    className="block px-4 py-2 text-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Daftar Magang
                  </Link>
                  <Link
                    href="/daftar-kerja"
                    className="block px-4 py-2 text-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Daftar Kerja
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/kerja-status-pendaftaran"
              className="text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant"
            >
              Status Seleksi
            </Link>
            <Link
              href="/absensi"
              className="text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant"
            >
              Absensi
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDark(!dark)}
              aria-label="Ganti tema"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container text-lg hover:bg-light-surface-container-low dark:border-dark-outline-variant dark:bg-dark-surface-container dark:hover:bg-dark-surface-variant"
            >
              {dark ? "☀" : "☾"}
            </button>

            <Link
              href="#profil-kerja"
              className="flex items-center gap-2 rounded-full border border-light-primary bg-light-surface-container px-2 py-1.5 dark:border-dark-primary dark:bg-dark-surface-container"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-light-primary text-xs font-bold text-white dark:bg-dark-primary dark:text-dark-on-primary">
                A
              </span>
              <span className="hidden text-sm font-medium sm:inline">
                amarazoeya
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full border border-light-outline-variant opacity-40 dark:border-dark-outline-variant" />
        <div className="pointer-events-none absolute -right-32 top-96 h-96 w-96 rounded-full border border-light-outline-variant opacity-40 dark:border-dark-outline-variant" />

        <section
          id="profil-kerja"
          className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
        >
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* SIDEBAR */}
            <aside className="flex flex-col gap-6 lg:col-span-4">
              <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container p-6 shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-light-primary font-display text-xl font-bold text-white dark:bg-dark-primary dark:text-dark-on-primary">
                    {profile.nama.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate font-display font-bold">
                      {profile.nama}
                    </h2>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Lowongan: {profile.lowongan || "-"}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4 border-t border-light-outline-variant pt-4 dark:border-dark-outline-variant">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Status Kerja
                    </span>
                    <span className="rounded-full bg-light-secondary px-3 py-1 text-xs font-semibold text-white dark:bg-dark-tertiary dark:text-dark-on-tertiary">
                      -
                    </span>
                  </div>

                  <ProfileInfo label="Posisi / Divisi" value={profile.lowongan || "-"} />
                  <ProfileInfo
                    label="Atasan / Manager"
                    value="-"
                  />
                  <ProfileInfo
                    label="Masa Kontrak Kerja"
                    value="-"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container p-6 shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container">
                <h3 className="mb-4 font-display font-bold">
                  Pengaturan Akun
                </h3>

                <button
                  type="button"
                  onClick={() => {
                    setPasswordOpen(true);
                    setPasswordFeedback("");
                  }}
                  className="mb-2 flex w-full items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-4 py-3 text-left text-sm font-semibold hover:bg-light-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:bg-dark-surface-variant"
                >
                  <span>🔒</span>
                  Ganti Password
                </button>

                <button type="button" onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-4 py-3 text-sm font-semibold text-error hover:bg-error/10 dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
                >
                  <span>↪</span>
                  Keluar
                </button>
              </div>
            </aside>

            {/* KONTEN PROFIL */}
            <div className="flex flex-col gap-8 lg:col-span-8">
              <form
                onSubmit={handleProfileSubmit}
                className="flex flex-col gap-6 rounded-2xl border border-light-outline-variant bg-light-surface-container p-6 shadow-sm sm:p-8 dark:border-dark-outline-variant dark:bg-dark-surface-container"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-light-outline-variant pb-5 sm:flex-row sm:items-center dark:border-dark-outline-variant">
                  <div>
                    <h1 className="font-display text-2xl font-bold">
                      Profil Peserta Kerja
                    </h1>
                    <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Data diri yang Anda isi saat pendaftaran kerja.
                    </p>
                  </div>
                  <span className="self-start rounded-full bg-light-secondary px-3 py-1.5 text-xs font-semibold text-white dark:bg-dark-tertiary dark:text-dark-on-tertiary sm:self-center">
                    Akun Terverifikasi
                  </span>
                </div>

                {profileFeedback && (
                  <div
                    role="status"
                    className="rounded-lg border border-light-secondary bg-light-secondary/10 p-3 text-sm dark:border-dark-tertiary"
                  >
                    {profileFeedback}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField label="Nama Lengkap">
                    <input
                      className={inputClass}
                      disabled value={profile.nama}
                      onChange={(e) => updateProfile("nama", e.target.value)}
                      required
                    />
                  </FormField>

                  <FormField label="No. Identitas / NIK">
                    <input
                      className={inputClass}
                      disabled value={profile.nik}
                      maxLength={16}
                      inputMode="numeric"
                      onChange={(e) =>
                        updateProfile(
                          "nik",
                          e.target.value.replace(/\D/g, "")
                        )
                      }
                      required
                    />
                  </FormField>

                  <FormField label="Tanggal Lahir">
                    <input
                      type="date"
                      className={inputClass}
                      disabled value={profile.tanggalLahir}
                      onChange={(e) =>
                        updateProfile("tanggalLahir", e.target.value)
                      }
                      required
                    />
                  </FormField>

                  <FormField label="Pilihan Lowongan">
                    <select
                      className={inputClass}
                      disabled value={profile.lowongan}
                      onChange={(e) =>
                        updateProfile("lowongan", e.target.value)
                      }
                    >
                      <option hidden value={profile.lowongan}>{profile.lowongan}</option>
                      {[
                        "UI/UX Designer",
                        "Frontend Developer",
                        "Backend Developer",
                        "Digital Marketing",
                        "Admin & Operasional",
                        "Data Analyst",
                        "Content Creator",
                      ].map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </FormField>

                  <div className="sm:col-span-2">
                    <FormField label="Pendidikan Terakhir">
                      <select
                        className={inputClass}
                        disabled value={profile.pendidikan}
                        onChange={(e) =>
                          updateProfile("pendidikan", e.target.value)
                        }
                      >
                        <option hidden value={profile.pendidikan}>{profile.pendidikan}</option>
                        {["SMA / SMK", "D3", "D4 / S1", "S2", "S3"].map(
                          (item) => (
                            <option key={item}>{item}</option>
                          )
                        )}
                      </select>
                    </FormField>
                  </div>

                  <FormField label="Jenis Kelamin">
                    <select
                      className={inputClass}
                      disabled value={profile.gender}
                      onChange={(e) =>
                        updateProfile("gender", e.target.value)
                      }
                    >
                      <option>Laki-laki</option>
                      <option>Perempuan</option>
                    </select>
                  </FormField>

                  <FormField label="Usia">
                    <input
                      type="number"
                      min="17"
                      max="65"
                      className={inputClass}
                      disabled value={profile.usia}
                      onChange={(e) => updateProfile("usia", e.target.value)}
                    />
                  </FormField>

                  <FormField label="Domisili">
                    <input
                      className={inputClass}
                      value={profile.domisili}
                      onChange={(e) =>
                        updateProfile("domisili", e.target.value)
                      }
                    />
                  </FormField>

                  <FormField label="No. Telepon / HP">
                    <input
                      type="tel"
                      className={inputClass}
                      value={profile.telepon}
                      onChange={(e) =>
                        updateProfile("telepon", e.target.value)
                      }
                    />
                  </FormField>
                </div>

                <div className="flex justify-end border-t border-light-outline-variant pt-5 dark:border-dark-outline-variant">
                  <button
                    type="submit"
                    className="rounded-lg bg-light-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-light-primary-hover active:scale-[0.99] dark:bg-dark-primary dark:text-dark-on-primary dark:hover:bg-dark-primary-hover"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>

              {/* FORM GANTI PASSWORD */}
              {passwordOpen && (
                <form
                  onSubmit={handlePasswordSubmit}
                  className="flex flex-col gap-5 rounded-2xl border border-light-outline-variant bg-light-surface-container p-6 shadow-sm sm:p-8 dark:border-dark-outline-variant dark:bg-dark-surface-container"
                >
                  <div className="border-b border-light-outline-variant pb-4 dark:border-dark-outline-variant">
                    <h2 className="font-display text-xl font-bold">
                      Ganti Password
                    </h2>
                    <p className="mt-1 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Perbarui password akun Anda untuk menjaga keamanan.
                    </p>
                  </div>

                  {passwordFeedback && (
                    <div
                      role="status"
                      className="rounded-lg border border-light-secondary bg-light-secondary/10 p-3 text-sm dark:border-dark-tertiary"
                    >
                      {passwordFeedback}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <FormField label="Password Saat Ini">
                      <input
                        type="password"
                        className={inputClass}
                        placeholder="Password saat ini"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                      />
                    </FormField>

                    <FormField label="Password Baru">
                      <input
                        type="password"
                        className={inputClass}
                        placeholder="Min. 8 karakter"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        minLength={8}
                        required
                      />
                    </FormField>

                    <FormField label="Konfirmasi Password Baru">
                      <input
                        type="password"
                        className={inputClass}
                        placeholder="Ulangi password baru"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </FormField>
                  </div>

                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPasswordOpen(false);
                        setPasswordFeedback("");
                      }}
                      className="rounded-lg border border-light-outline-variant px-5 py-2.5 text-sm font-semibold hover:bg-light-surface-variant dark:border-dark-outline-variant dark:hover:bg-dark-surface-variant"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-light-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-on-primary"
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
      <footer className="border-t border-light-outline-variant bg-light-surface-container-low py-6 dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center text-xs text-light-on-surface-variant sm:flex-row sm:px-6 sm:text-left dark:text-dark-on-surface-variant">
          <p>© 2026 Rumah Magang. Semua hak dilindungi.</p>
          <p>Platform pengembangan karier dan kesempatan kerja.</p>
        </div>
      </footer>
    </div>
  );
}

function ProfileInfo({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block w-full">
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}
