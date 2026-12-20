
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <rect width="18" height="11" x="3" y="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <path d="m2 2 20 20" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m14.14-14.14-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

type PasswordFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
};

function PasswordField({
  id,
  label,
  placeholder,
  value,
  onChange,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={id}
        className="font-label text-sm font-medium text-light-on-surface dark:text-dark-on-surface"
      >
        {label}
      </label>

      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <LockIcon />
        </span>

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          autoComplete="new-password"
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required
          className="w-full rounded border border-light-outline-variant bg-light-surface-container-low py-3 pl-11 pr-12 font-body text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:placeholder:text-dark-outline dark:focus:border-dark-primary dark:focus:ring-dark-primary"
        />

        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
          aria-pressed={visible}
          className="absolute right-3 rounded p-1 text-light-on-surface-variant transition-colors hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface"
        >
          <EyeIcon visible={visible} />
        </button>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  const [isDark, setIsDark] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState<"error" | "success">("error");

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const darkMode = savedTheme === "dark";

    setIsDark(darkMode);
    document.documentElement.classList.toggle("dark", darkMode);
  }, []);

  function toggleTheme() {
    const nextTheme = !isDark;

    setIsDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem("rumah-magang-theme", nextTheme ? "dark" : "light");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setFeedbackType("error");
      setFeedback("Mohon lengkapi semua kolom pendaftaran.");
      return;
    }

    if (password.length < 8) {
      setFeedbackType("error");
      setFeedback("Kata sandi minimal harus terdiri dari 8 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setFeedbackType("error");
      setFeedback("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    if (!agreeTerms) {
      setFeedbackType("error");
      setFeedback("Mohon setujui Syarat & Ketentuan terlebih dahulu.");
      return;
    }

    setFeedbackType("success");
    setFeedback("Sedang membuat akun...");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setFeedbackType("error");
        setFeedback(data.message || "Pendaftaran gagal.");
        return;
      }

      setFeedbackType("success");
      setFeedback("Akun berhasil dibuat. Mengalihkan ke halaman login...");

      window.setTimeout(() => {
        window.location.assign("/login");
      }, 1200);
    } catch {
      setFeedbackType("error");
      setFeedback("Tidak dapat terhubung ke server. Coba lagi.");
    }
  }

  return (
    <main className="relative grid min-h-screen grid-cols-1 overflow-hidden bg-light-surface font-body text-light-on-surface transition-colors duration-150 dark:bg-dark-surface dark:text-dark-on-surface lg:grid-cols-12">

      {/* Theme toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
        aria-pressed={isDark}
        className="fixed right-4 top-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container text-light-on-surface shadow-sm transition-colors hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container dark:text-dark-on-surface dark:hover:bg-dark-surface-variant dark:focus-visible:ring-dark-primary sm:right-6 sm:top-6"
      >
        {isDark ? (
          <SunIcon />
        ) : (
          <MoonIcon />
        )}
      </button>

      {/* Left section */}
      <section className="relative z-10 flex flex-col justify-between gap-10 px-6 py-8 sm:px-8 lg:col-span-6 lg:px-12 lg:py-12 xl:px-16">
        {/* Brand */}
        <header>
          <Link href="/beranda" className="inline-flex items-center gap-2.5">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
              <Image
                src="/images/logo-galeri-magang.png"
                alt="Logo Rumah Magang"
                fill
                sizes="40px"
                className="object-contain"
                priority
              />
            </div>
            <span className="font-title text-base font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
              Rumah Magang
            </span>
          </Link>
        </header>

        {/* Main visual and copy */}
        <div className="mx-auto flex w-full max-w-xl flex-col gap-6 lg:mx-0">
          <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container">
            <Image
              src="/images/internship-documentary.png"
              alt="Mahasiswa dan mentor profesional berkolaborasi di ruang kerja modern"
              width={900}
              height={600}
              priority
              className="h-52 w-full object-cover sm:h-64 lg:h-72"
            />
          </div>

          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-light-outline-variant bg-light-surface-container px-3 py-1 dark:border-dark-outline-variant dark:bg-dark-surface-container">
              <span className="h-2 w-2 rounded-full bg-light-secondary dark:bg-dark-tertiary" />
              <span className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Mulai Perjalanan Kariermu
              </span>
            </div>

            <h1 className="text-balance font-display text-[28px] font-bold leading-9 tracking-tight text-light-on-surface dark:text-dark-on-surface lg:text-[40px] lg:leading-[48px]">
              Buat Akun dan Temukan{" "}
              <span className="text-light-primary dark:text-dark-primary">
                Magang
              </span>{" "}
              Terbaik
            </h1>

            <p className="max-w-prose text-pretty text-sm leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant sm:text-base">
              Lengkapi profil singkatmu untuk mengakses ratusan lowongan magang
              terverifikasi dan bimbingan mentor profesional.
            </p>
          </div>
        </div>

        {/* Bottom note */}
        <footer className="hidden items-center gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant sm:flex">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4 shrink-0 text-light-secondary dark:text-dark-tertiary"
          >
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
          <span className="text-xs leading-5">
            Gratis untuk mahasiswa dan lulusan baru di seluruh Indonesia
          </span>
        </footer>
      </section>

      {/* Right section */}
      <section className="relative z-10 flex items-center justify-center px-4 py-8 sm:px-8 lg:col-span-6 lg:px-12 lg:py-12">
        <article className="w-full max-w-md rounded-xl border border-light-outline-variant bg-light-surface-container p-6 text-light-on-surface shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container dark:text-dark-on-surface sm:p-8">
          {/* Card heading */}
          <header className="mb-6">
            <h2 className="font-headline text-[26px] font-bold leading-9 text-light-on-surface dark:text-dark-on-surface">
              Daftar akun baru
            </h2>
            <p className="mt-1 text-sm leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Lengkapi data dirimu untuk memulai
            </p>
          </header>

          {/* Register form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4"
          >
            {/* Full name */}
            <div className="flex w-full flex-col gap-2">
              <label
                htmlFor="full-name"
                className="font-label text-sm font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                Nama Lengkap
              </label>

              <div className="relative flex items-center">
                <span className="pointer-events-none absolute left-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <UserIcon />
                </span>

                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Masukkan nama lengkap"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  required
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-low py-3 pl-11 pr-4 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:placeholder:text-dark-outline dark:focus:border-dark-primary dark:focus:ring-dark-primary"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex w-full flex-col gap-2">
              <label
                htmlFor="email"
                className="font-label text-sm font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                Email
              </label>

              <div className="relative flex items-center">
                <span className="pointer-events-none absolute left-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <MailIcon />
                </span>

                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Masukkan email kamu"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-low py-3 pl-11 pr-4 text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:placeholder:text-dark-outline dark:focus:border-dark-primary dark:focus:ring-dark-primary"
                />
              </div>
            </div>

            {/* Password */}
            <PasswordField
              id="password"
              label="Kata Sandi"
              placeholder="Buat kata sandi"
              value={password}
              onChange={setPassword}
            />

            {/* Confirm password */}
            <PasswordField
              id="confirm-password"
              label="Konfirmasi Kata Sandi"
              placeholder="Ulangi kata sandi"
              value={confirmPassword}
              onChange={setConfirmPassword}
            />

            {/* Terms */}
            <div className="pt-1">
              <label className="inline-flex cursor-pointer select-none items-start gap-2">
                <input
                  id="agree-terms"
                  type="checkbox"
                  name="terms"
                  checked={agreeTerms}
                  onChange={(event) => setAgreeTerms(event.target.checked)}
                  className="mt-0.5 h-4 w-4 cursor-pointer rounded-sm border-light-outline bg-light-surface-container-low text-light-primary focus:ring-light-primary focus:ring-offset-0 dark:border-dark-outline dark:bg-dark-surface-container-low dark:text-dark-primary dark:focus:ring-dark-primary"
                />

                <span className="text-xs leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Saya menyetujui{" "}
                  <Link
                    href="/syarat-ketentuan"
                    className="font-semibold text-light-primary hover:underline dark:text-dark-primary"
                  >
                    Syarat &amp; Ketentuan
                  </Link>{" "}
                  serta{" "}
                  <Link
                    href="/kebijakan-privasi"
                    className="font-semibold text-light-primary hover:underline dark:text-dark-primary"
                  >
                    Kebijakan Privasi
                  </Link>
                  .
                </span>
              </label>
            </div>

            {/* Feedback */}
            {feedback && (
              <p
                role="status"
                aria-live="polite"
                className={`rounded border px-3 py-2 text-xs leading-5 ${
                  feedbackType === "error"
                    ? "border-red-300 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
                    : "border-light-outline-variant bg-light-surface-container-low text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
                }`}
              >
                {feedback}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded bg-light-primary px-6 py-3 font-label text-sm font-semibold text-white transition-colors hover:bg-light-primary-hover active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 dark:bg-dark-primary dark:text-dark-on-primary dark:hover:bg-dark-primary-hover dark:focus-visible:ring-dark-primary"
            >
              Daftar
            </button>

            {/* Divider */}
            <div
              className="relative flex items-center py-1"
              role="separator"
              aria-label="atau"
            >
              <div className="flex-grow border-t border-light-outline-variant dark:border-dark-outline-variant" />
              <span className="mx-4 flex-shrink text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                atau
              </span>
              <div className="flex-grow border-t border-light-outline-variant dark:border-dark-outline-variant" />
            </div>

            {/* Google */}
            <button
              type="button"
              onClick={() => {
                setFeedbackType("error");
                setFeedback("Pendaftaran dengan Google belum dihubungkan ke layanan autentikasi.");
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded border border-light-outline-variant bg-light-surface-container px-6 py-3 font-label text-sm font-semibold text-light-on-surface transition-colors hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container dark:text-dark-on-surface dark:hover:bg-dark-surface-variant dark:focus-visible:ring-dark-primary"
            >
              <GoogleIcon />
              Daftar dengan Google
            </button>
          </form>

          {/* Login redirect */}
          <footer className="mt-6 text-center">
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Sudah punya akun?
              <Link
                href="/login"
                className="ml-1 font-semibold text-light-primary transition-colors hover:text-light-primary-hover hover:underline dark:text-dark-primary dark:hover:text-dark-primary-hover"
              >
                Masuk di sini
              </Link>
            </p>
          </footer>
        </article>
      </section>
    </main>
  );
}
