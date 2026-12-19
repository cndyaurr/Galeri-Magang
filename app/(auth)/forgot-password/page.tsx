
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");
    setError("");

    const emailValue = email.trim();

    if (!emailValue) {
      setError("Mohon masukkan alamat email yang terdaftar.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: emailValue }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Gagal mengirim tautan reset kata sandi."
        );
      }

      setFeedback(
        data.message ||
          `Jika email ${emailValue} terdaftar, instruksi pengaturan ulang kata sandi akan dikirim. Silakan periksa kotak masuk atau folder spam.`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan. Silakan coba kembali."
      );
    } finally {
      setLoading(false);
    }
  }

  const heading = "text-[#302C28] dark:text-[#F5F0EB]";
  const muted = "text-[#635D59] dark:text-[#B1AAA4]";
  const surface =
    "bg-white dark:bg-[#24211E] border border-[#E3DAD3] dark:border-[#3D3833]";

  return (
    <main className="relative min-h-screen grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-[#F6ECE0] text-[#302C28] dark:bg-[#1A1816] dark:text-[#F5F0EB] font-[Inter,sans-serif] transition-colors">
      {/* BACKGROUND DECORATION */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-40 text-[#E3DAD3] dark:text-[#3D3833]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-120 260 C260 120 620 420 980 240 C1220 120 1380 200 1560 140"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M-80 580 C320 440 680 700 1080 520 C1280 430 1420 500 1580 440"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M-100 820 C340 700 740 880 1140 740 C1320 680 1440 720 1560 680"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      {/* THEME TOGGLE */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-30">
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          aria-label={
            darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"
          }
          aria-pressed={darkMode}
          className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm border transition-colors ${surface}`}
        >
          {darkMode ? (
            <svg
              className="w-5 h-5 text-[#E5C370]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>
      </div>

      {/* LEFT SECTION */}
      <section className="relative z-10 lg:col-span-6 px-6 py-10 sm:px-10 lg:px-12 lg:py-12 flex flex-col justify-between gap-10">
        {/* BRAND */}
        <header>
          <Link href="/beranda" className="inline-flex items-center gap-2">
            <img
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              className="w-10 h-10 object-contain"
            />
            <span className={`font-semibold tracking-tight ${heading}`}>
              Rumah Magang
            </span>
          </Link>
        </header>

        {/* VISUAL AND INTRODUCTION */}
        <div className="flex flex-col gap-6 max-w-xl mx-auto lg:mx-0 w-full">
          <div className={`overflow-hidden rounded-2xl shadow-sm ${surface}`}>
            <img
              src="/images/internship-documentary.png"
              alt="Mahasiswa dan mentor berkolaborasi di ruang kerja"
              className="w-full h-52 sm:h-64 lg:h-72 object-cover"
            />
          </div>

          <div className="flex flex-col gap-3">
            <div className={`inline-flex items-center gap-2 self-start px-3 py-1 rounded-full border ${surface}`}>
              <span className="w-2 h-2 rounded-full bg-[#78845B] dark:bg-[#8B9A6D]" />
              <span className={`text-xs font-medium ${muted}`}>
                Pemulihan Akses Akun
              </span>
            </div>

            <h1 className={`text-3xl sm:text-4xl font-bold leading-tight tracking-tight ${heading}`}>
              Kembali Terhubung dengan{" "}
              <span className="text-[#A85F46] dark:text-[#D97B5E]">
                Peluang
              </span>{" "}
              Kariermu
            </h1>

            <p className={`text-sm sm:text-base leading-relaxed max-w-prose ${muted}`}>
              Atur ulang kata sandi akun Rumah Magang kamu dengan aman agar
              dapat melanjutkan pendaftaran dan memantau lamaran magangmu.
            </p>
          </div>
        </div>

        {/* SECURITY NOTE */}
        <footer className={`hidden sm:flex items-center gap-3 text-xs ${muted}`}>
          <svg
            className="w-4 h-4 text-[#78845B] dark:text-[#8B9A6D] shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>
            Tautan reset berlaku selama 30 menit demi keamanan akun
          </span>
        </footer>
      </section>

      {/* RIGHT SECTION */}
      <section className="relative z-10 lg:col-span-6 flex items-center justify-center px-4 py-10 sm:px-10 lg:px-12">
        <article className={`w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-sm ${surface}`}>
          {/* BACK TO LOGIN */}
          <div className="mb-7">
            <Link
              href="/login"
              className={`inline-flex items-center gap-2 text-sm font-medium ${muted} hover:text-[#A85F46] dark:hover:text-[#D97B5E] transition-colors`}
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
              Kembali ke halaman masuk
            </Link>
          </div>

          {/* CARD HEADER */}
          <header className="mb-7">
            <h2 className={`text-2xl font-bold ${heading}`}>
              Lupa kata sandi?
            </h2>
            <p className={`text-sm leading-relaxed mt-2 ${muted}`}>
              Masukkan email yang terdaftar dan kami akan mengirimkan tautan
              untuk mengatur ulang kata sandi kamu.
            </p>
          </header>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="reset-email"
                className={`text-sm font-semibold ${heading}`}
              >
                Email
              </label>

              <div className="relative">
                <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${muted}`}>
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>

                <input
                  id="reset-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Masukkan email kamu"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                    setFeedback("");
                  }}
                  className="w-full pl-11 pr-4 py-3 rounded-lg bg-[#F2E8DC] dark:bg-[#2C2824] text-[#302C28] dark:text-[#F5F0EB] placeholder:text-[#7C7671] dark:placeholder:text-[#96908A] border border-[#E3DAD3] dark:border-[#3D3833] focus:border-[#A85F46] focus:ring-1 focus:ring-[#A85F46] dark:focus:border-[#D97B5E] dark:focus:ring-[#D97B5E] focus:outline-none text-sm transition-colors"
                />
              </div>
            </div>

            {/* FEEDBACK */}
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 px-4 py-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300"
              >
                <span className="text-sm">!</span>
                <p className="text-xs leading-relaxed">{error}</p>
              </div>
            )}

            {feedback && (
              <div
                role="status"
                className="flex items-start gap-2 px-4 py-3 rounded-lg bg-[#F2E8DC] dark:bg-[#2C2824] border border-[#E3DAD3] dark:border-[#3D3833]"
              >
                <svg
                  className="w-5 h-5 text-[#78845B] dark:text-[#8B9A6D] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <p className={`text-xs leading-relaxed ${heading}`}>
                  {feedback}
                </p>
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 mt-1 rounded-lg bg-[#A85F46] hover:bg-[#904C34] active:scale-[0.99] text-white dark:bg-[#D97B5E] dark:hover:bg-[#EB9679] dark:text-[#1A1816] font-semibold text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Mengirim..." : "Kirim Tautan Reset"}
            </button>
          </form>

          {/* LOGIN REDIRECT */}
          <footer className={`mt-7 text-center text-sm ${muted}`}>
            Ingat kata sandi kamu?
            <Link
              href="/login"
              className="ml-1 font-semibold text-[#A85F46] hover:text-[#904C34] dark:text-[#D97B5E] dark:hover:text-[#EB9679]"
            >
              Masuk di sini
            </Link>
          </footer>
        </article>
      </section>
    </main>
  );
}

