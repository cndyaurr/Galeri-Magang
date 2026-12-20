
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  const [isDark, setIsDark] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState<"success" | "error" | "info">("info");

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
    localStorage.setItem("rumah-magang-theme", nextTheme ? "dark" : "light");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setFeedbackType("error");
      setFeedback("Mohon lengkapi email dan kata sandi kamu untuk melanjutkan.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFeedbackType("error");
      setFeedback("Format email tidak valid. Silakan periksa kembali.");
      return;
    }

    setFeedbackType("info");
    setFeedback("Sedang memproses login...");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
          remember,
          next: new URLSearchParams(window.location.search).get("next") ?? undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setFeedbackType("error");
        setFeedback(data.message || "Login gagal.");
        return;
      }

      setFeedbackType("success");
      setFeedback("Login berhasil. Mengalihkan halaman...");

      window.location.assign(data.redirectTo);
    } catch {
      setFeedbackType("error");
      setFeedback("Tidak dapat terhubung ke server. Coba lagi.");
    }
  };

  const handleGoogleLogin = () => {
    setFeedbackType("info");
    setFeedback("Login dengan Google belum diaktifkan. Hubungkan terlebih dahulu dengan OAuth Google.");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F6ECE0] text-[#302C28] transition-colors duration-200 dark:bg-[#1A1816] dark:text-[#F5F0EB]">
      {/* Tombol ganti tema */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
        aria-pressed={isDark}
        className="fixed right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#E3DAD3] bg-white text-[#302C28] shadow-sm transition hover:bg-[#F2E8DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85F46] dark:border-[#3D3833] dark:bg-[#24211E] dark:text-[#F5F0EB] dark:hover:bg-[#34302C] sm:right-6 sm:top-6"
      >
        {isDark ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m14.14-14.14-1.41 1.41" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5" aria-hidden="true">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        )}
      </button>

      {/* Background dekorasi */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-[#E3DAD3] opacity-50 dark:text-[#3D3833]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path d="M-120 260 C260 120 620 420 980 240 C1220 120 1380 200 1560 140" stroke="currentColor" strokeWidth="1.25" />
        <path d="M-80 580 C320 440 680 700 1080 520 C1280 430 1420 500 1580 440" stroke="currentColor" strokeWidth="1.25" />
        <path d="M-100 820 C340 700 740 880 1140 740 C1320 680 1440 720 1560 680" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* Kolom kiri */}
        <section className="flex flex-col justify-between gap-10 px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12 xl:px-16">
          {/* Logo */}
          <header>
            <Link href="/beranda" className="inline-flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0">
                <Image
                  src="/images/logo-galeri-magang.png"
                  alt="Logo Rumah Magang"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <span className="font-[family-name:var(--font-plus-jakarta)] text-base font-semibold tracking-tight">
                Rumah Magang
              </span>
            </Link>
          </header>

          {/* Ilustrasi dan deskripsi */}
          <div className="mx-auto flex w-full max-w-xl flex-col gap-6 lg:mx-0">
            <div className="overflow-hidden rounded-2xl border border-[#E3DAD3] bg-white shadow-sm dark:border-[#3D3833] dark:bg-[#24211E]">
              <div className="relative h-52 w-full sm:h-64 lg:h-72">
                <Image
                  src="/images/internship-documentary.png"
                  alt="Mahasiswa dan mentor profesional berkolaborasi di ruang kerja"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E3DAD3] bg-white px-3 py-1.5 dark:border-[#3D3833] dark:bg-[#24211E]">
                <span className="h-2 w-2 rounded-full bg-[#78845B] dark:bg-[#8B9A6D]" />
                <span className="text-xs font-medium text-[#635D59] dark:text-[#B1AAA4]">
                  Platform Magang &amp; Pengembangan Karier
                </span>
              </div>

              <h1 className="text-balance font-[family-name:var(--font-plus-jakarta)] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Jembatan Menuju{" "}
                <span className="text-[#A85F46] dark:text-[#D97B5E]">
                  Pengalaman
                </span>{" "}
                Profesional
              </h1>

              <p className="max-w-prose text-sm leading-7 text-[#635D59] dark:text-[#B1AAA4] sm:text-base">
                Temukan program magang terkurasi, bimbingan mentor industri,
                dan bangun portofolio karier sejak di bangku kuliah.
              </p>
            </div>
          </div>

          {/* Footer kiri */}
          <footer className="hidden items-center gap-2 text-xs text-[#635D59] dark:text-[#B1AAA4] sm:flex">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 shrink-0 text-[#78845B] dark:text-[#8B9A6D]" aria-hidden="true">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
            <span>Terhubung dengan 120+ mitra kampus &amp; industri</span>
          </footer>
        </section>

        {/* Kolom kanan */}
        <section className="flex items-center justify-center px-4 py-10 sm:px-8 lg:px-12">
          <article className="w-full max-w-md rounded-2xl border border-[#E3DAD3] bg-white p-6 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] sm:p-8">
            {/* Judul form */}
            <header className="mb-7">
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold">
                Masuk ke akunmu
              </h2>
              <p className="mt-2 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                Silakan masuk untuk melanjutkan
              </p>
            </header>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-semibold">
                  Email
                </label>

                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#635D59] dark:text-[#B1AAA4]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5" aria-hidden="true">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Masukkan email kamu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] py-3 pl-11 pr-4 text-sm text-[#302C28] outline-none transition placeholder:text-[#7C7671] focus:border-[#A85F46] focus:ring-1 focus:ring-[#A85F46] dark:border-[#3D3833] dark:bg-[#2C2824] dark:text-[#F5F0EB] dark:placeholder:text-[#96908A] dark:focus:border-[#D97B5E] dark:focus:ring-[#D97B5E]"
                  />
                </div>
              </div>

              {/* Kata sandi */}
              <div className="flex flex-col gap-2">
                <label htmlFor="password" className="text-sm font-semibold">
                  Kata Sandi
                </label>

                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#635D59] dark:text-[#B1AAA4]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5" aria-hidden="true">
                      <rect width="18" height="11" x="3" y="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Masukkan kata sandi"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] py-3 pl-11 pr-12 text-sm text-[#302C28] outline-none transition placeholder:text-[#7C7671] focus:border-[#A85F46] focus:ring-1 focus:ring-[#A85F46] dark:border-[#3D3833] dark:bg-[#2C2824] dark:text-[#F5F0EB] dark:placeholder:text-[#96908A] dark:focus:border-[#D97B5E] dark:focus:ring-[#D97B5E]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                    aria-pressed={showPassword}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#635D59] transition hover:text-[#302C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85F46] dark:text-[#B1AAA4] dark:hover:text-[#F5F0EB]"
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5" aria-hidden="true">
                        <path d="M3 3l18 18M10.58 10.58a2 2 0 0 0 2.83 2.83" />
                        <path d="M9.88 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-3.1 3.9M6.61 6.61A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 4.4-1.05" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5" aria-hidden="true">
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Ingat saya dan lupa password */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <label className="inline-flex cursor-pointer select-none items-center gap-2">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded border-[#7C7671] bg-[#F2E8DC] text-[#A85F46] focus:ring-[#A85F46] dark:border-[#96908A] dark:bg-[#2C2824] dark:text-[#D97B5E]"
                  />
                  <span className="text-sm text-[#635D59] dark:text-[#B1AAA4]">
                    Ingat saya
                  </span>
                </label>

                <Link
                  href="/forgot-password"
                  className="text-sm font-semibold text-[#A85F46] transition hover:text-[#904C34] hover:underline dark:text-[#D97B5E] dark:hover:text-[#EB9679]"
                >
                  Lupa kata sandi?
                </Link>
              </div>

              {/* Feedback */}
              {feedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg border px-3 py-3 text-sm ${
                    feedbackType === "error"
                      ? "border-red-300 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
                      : "border-[#E3DAD3] bg-[#F2E8DC] text-[#302C28] dark:border-[#3D3833] dark:bg-[#2C2824] dark:text-[#F5F0EB]"
                  }`}
                >
                  {feedback}
                </p>
              )}

              {/* Tombol masuk */}
              <button
                type="submit"
                className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-[#A85F46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#904C34] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85F46] focus-visible:ring-offset-2 dark:bg-[#D97B5E] dark:text-[#1A1816] dark:hover:bg-[#EB9679]"
              >
                Masuk
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4 py-1" role="separator" aria-label="atau">
                <div className="h-px flex-1 bg-[#E3DAD3] dark:bg-[#3D3833]" />
                <span className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
                  atau
                </span>
                <div className="h-px flex-1 bg-[#E3DAD3] dark:bg-[#3D3833]" />
              </div>

              {/* Google */}
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-[#E3DAD3] bg-white px-6 py-3 text-sm font-semibold text-[#302C28] transition hover:bg-[#F2E8DC] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85F46] dark:border-[#3D3833] dark:bg-[#24211E] dark:text-[#F5F0EB] dark:hover:bg-[#34302C]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Masuk dengan Google
              </button>
            </form>

            {/* Link daftar */}
            <footer className="mt-7 text-center">
              <p className="text-sm text-[#635D59] dark:text-[#B1AAA4]">
                Belum punya akun?
                <Link
                  href="/register"
                  className="ml-1 font-semibold text-[#A85F46] transition hover:text-[#904C34] hover:underline dark:text-[#D97B5E] dark:hover:text-[#EB9679]"
                >
                  Daftar di sini
                </Link>
              </p>
            </footer>
          </article>
        </section>
      </div>
    </main>
  );
}
