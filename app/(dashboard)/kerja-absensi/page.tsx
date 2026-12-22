
"use client";

import { useEffect, useRef, useState } from "react";

type AttendanceType =
  | "Absen Masuk (Check-In)"
  | "Absen Pulang (Check-Out)"
  | "Izin / Sakit";

type AttendanceRecord = {
  date: string;
  type: string;
  time: string;
  location: string;
  status: string;
  note: string;
};

const inputClass =
  "w-full rounded-xl border border-[#E3DAD3] bg-[#F2E8DC] px-4 py-3 text-sm text-[#302C28] outline-none transition placeholder:text-[#91877F] focus:border-[#A85F46] focus:ring-2 focus:ring-[#A85F46]/15 dark:border-[#3D3833] dark:bg-[#2C2824] dark:text-[#F5F0EB] dark:placeholder:text-[#96908A]";

const labelClass =
  "mb-2 block text-sm font-semibold text-[#302C28] dark:text-[#F5F0EB]";

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "sun":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m14.14-14.14-1.41 1.41" />
        </svg>
      );
    case "moon":
      return (
        <svg {...common}>
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      );
    case "camera":
      return (
        <svg {...common}>
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "upload":
      return (
        <svg {...common}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="m17 8-5-5-5 5M12 3v12" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    default:
      return null;
  }
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  }).format(date);
}

export default function KerjaAbsensiPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [attendanceType, setAttendanceType] =
    useState<AttendanceType>("Absen Masuk (Check-In)");

  const [location, setLocation] = useState(
    "WFO — Kantor Trillium Surabaya"
  );

  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [note, setNote] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackError, setFeedbackError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState<AttendanceRecord[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);

    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);

    document.documentElement.classList.toggle("dark", isDark);

    const updateClock = () => setCurrentDate(new Date());

    updateClock();

    const timer = window.setInterval(updateClock, 30000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadHistory() {
      try {
        const response = await fetch("/api/attendance?type=kerja", {
          cache: "no-store",
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Gagal mengambil riwayat absensi.");
        }

        const records: AttendanceRecord[] = (data.history || []).map(
          (item: {
            attendance_type: string;
            attendance_at: string;
            location: string;
            note: string | null;
            photo_path: string | null;
          }) => {
            const date = new Date(item.attendance_at);
            const typeLabel =
              item.attendance_type === "check_in"
                ? "Absen Masuk"
                : item.attendance_type === "check_out"
                  ? "Absen Pulang"
                  : "Izin / Sakit";

            return {
              date: formatDate(date),
              type: typeLabel,
              time: `${typeLabel} • ${formatTime(date)} WIB`,
              location: item.location.startsWith("WFO")
                ? "WFO Kantor Trillium"
                : "WFH",
              status: item.photo_path ? "Foto Terunggah" : "Tanpa Foto",
              note: item.note || "",
            };
          },
        );

        if (!cancelled) setHistory(records);
      } catch (error) {
        console.error("Load attendance history error:", error);
        if (!cancelled) {
          setFeedbackError(true);
          setFeedback(
            error instanceof Error ? error.message : "Gagal mengambil riwayat absensi.",
          );
        }
      }
    }

    loadHistory();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  function toggleTheme() {
    const nextTheme = !darkMode;

    setDarkMode(nextTheme);

    document.documentElement.classList.toggle("dark", nextTheme);

    localStorage.setItem(
      "rumah-magang-theme",
      nextTheme ? "dark" : "light"
    );
  }

  function handlePhotoChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    const validTypes = ["image/jpeg", "image/png"];

    if (!validTypes.includes(file.type)) {
      setFeedbackError(true);
      setFeedback("Format foto harus JPG atau PNG.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFeedbackError(true);
      setFeedback("Ukuran foto maksimal 5 MB.");
      event.target.value = "";
      return;
    }

    setFeedback("");
    setFeedbackError(false);
    setPhoto(file);

    const previewUrl = URL.createObjectURL(file);
    setPhotoPreview(previewUrl);
  }

  function removePhoto() {
    setPhoto(null);
    setPhotoPreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");
    setFeedbackError(false);

    if (attendanceType !== "Izin / Sakit" && !photo) {
      setFeedbackError(true);
      setFeedback("Silakan unggah foto bukti kehadiran terlebih dahulu.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("type", "kerja");
      formData.append("attendanceType", attendanceType);
      formData.append("location", location);
      formData.append("note", note);
      if (photo) formData.append("photo", photo);

      const response = await fetch("/api/attendance", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal menyimpan absensi.");
      }

      const historyResponse = await fetch("/api/attendance?type=kerja", {
        cache: "no-store",
      });
      const historyData = await historyResponse.json();

      if (historyResponse.ok) {
        const records: AttendanceRecord[] = (historyData.history || []).map(
          (item: {
            attendance_type: string;
            attendance_at: string;
            location: string;
            note: string | null;
            photo_path: string | null;
          }) => {
            const date = new Date(item.attendance_at);
            const typeLabel =
              item.attendance_type === "check_in"
                ? "Absen Masuk"
                : item.attendance_type === "check_out"
                  ? "Absen Pulang"
                  : "Izin / Sakit";

            return {
              date: formatDate(date),
              type: typeLabel,
              time: `${typeLabel} • ${formatTime(date)} WIB`,
              location: item.location.startsWith("WFO")
                ? "WFO Kantor Trillium"
                : "WFH",
              status: item.photo_path ? "Foto Terunggah" : "Tanpa Foto",
              note: item.note || "",
            };
          },
        );
        setHistory(records);
      }

      setSubmitted(true);
      setFeedback("Absensi kerja berhasil dicatat.");
      removePhoto();
      setNote("");
      window.setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      setFeedbackError(true);
      setFeedback(
        error instanceof Error ? error.message : "Gagal menyimpan absensi.",
      );
    }
  }

  const todayStatus = submitted
    ? "Sudah Mengirim Absensi"
    : "Belum Absen Hari Ini";

  return (
    <div className="min-h-screen bg-[#F6ECE0] font-[Inter,sans-serif] text-[#302C28] transition-colors duration-200 dark:bg-[#1A1816] dark:text-[#F5F0EB]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E3DAD3] bg-[#F6ECE0]/95 backdrop-blur-md dark:border-[#3D3833] dark:bg-[#1A1816]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="/beranda" className="flex shrink-0 items-center gap-2">
            <img
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              className="h-10 w-10 object-contain"
            />
            <span className="font-[Plus_Jakarta_Sans,sans-serif] text-base font-bold tracking-tight">
              Rumah Magang
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <a
              href="/beranda"
              className="text-[#635D59] transition hover:text-[#A85F46] dark:text-[#B1AAA4]"
            >
              Dashboard
            </a>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-1 text-[#635D59] transition hover:text-[#A85F46] dark:text-[#B1AAA4]"
              >
                Pendaftaran
                <Icon
                  name="chevron"
                  className={`h-4 w-4 transition ${menuOpen ? "rotate-180" : ""}`}
                />
              </button>

              {menuOpen && (
                <div className="absolute left-0 top-full mt-3 w-48 overflow-hidden rounded-xl border border-[#E3DAD3] bg-white py-2 shadow-lg dark:border-[#3D3833] dark:bg-[#24211E]">
                  <a
                    href="/daftar-magang"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2.5 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                  >
                    Daftar Magang
                  </a>
                  <a
                    href="/daftar-kerja"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2.5 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                  >
                    Daftar Kerja
                  </a>
                </div>
              )}
            </div>

            <a
              href="/kerja-status-pendaftaran"
              className="text-[#635D59] transition hover:text-[#A85F46] dark:text-[#B1AAA4]"
            >
              Status Seleksi
            </a>

            <a
              href="/kerja-absensi"
              className="font-semibold text-[#A85F46] dark:text-[#D97B5E]"
            >
              Absensi
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"
              }
              aria-pressed={darkMode}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3DAD3] bg-white transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              {mounted && darkMode ? (
                <Icon name="sun" className="h-4 w-4 text-[#E5C370]" />
              ) : (
                <Icon name="moon" className="h-4 w-4" />
              )}
            </button>

            <a
              href="/profil-kerja"
              className="flex items-center gap-2 rounded-full border border-[#E3DAD3] bg-white px-2.5 py-1.5 transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#A85F46] text-white">
                <Icon name="user" className="h-4 w-4" />
              </span>
              <span className="hidden text-xs font-semibold sm:inline">
                Profil Kerja
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-32 h-96 w-96 rounded-full bg-[#DDBB69]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-[500px] h-96 w-96 rounded-full bg-[#A85F46]/10 blur-3xl"
        />

        <section className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* SIDEBAR */}
            <aside className="flex flex-col gap-5 lg:col-span-4">
              {/* PROFIL */}
              <div className="rounded-2xl border border-[#E3DAD3] bg-white p-6 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E]">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#A85F46] text-white">
                    <Icon name="user" className="h-8 w-8" />
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate font-[Plus_Jakarta_Sans,sans-serif] text-base font-bold">
                      Peserta Kerja
                    </h2>
                    <p className="mt-1 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                      #RK-2026-0418
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4 border-t border-[#E3DAD3] pt-4 dark:border-[#3D3833]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-[#635D59] dark:text-[#B1AAA4]">
                      Status
                    </span>
                    <span className="rounded-full bg-[#78845B]/20 px-3 py-1 text-xs font-semibold text-[#667447] dark:bg-[#8B9A6D]/20 dark:text-[#B7C68E]">
                      Aktif Bekerja
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
                      Posisi Pekerjaan
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      Web Developer
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
                      Total Hadir
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      18 Hari • 100% Tepat Waktu
                    </p>
                  </div>
                </div>
              </div>

              {/* KETENTUAN */}
              <div className="rounded-2xl border border-[#E3DAD3] bg-white p-6 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E]">
                <h3 className="font-[Plus_Jakarta_Sans,sans-serif] text-base font-bold">
                  Ketentuan Absensi Kerja
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                  Absensi masuk dibuka pukul 08.00–09.30 WIB dan absensi
                  pulang pukul 16.30–18.00 WIB. Wajib menyertakan foto
                  selfie di lokasi kerja atau ruang kerja WFH.
                </p>

                <a
                  href="#kontak"
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[#E3DAD3] bg-[#F2E8DC] px-4 py-3 text-sm font-semibold transition hover:bg-[#E9E1DB] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                >
                  <Icon name="phone" className="h-4 w-4 text-[#78845B]" />
                  Hubungi Admin
                </a>
              </div>

              {/* JADWAL */}
              <div className="rounded-2xl border border-[#DDBB69]/50 bg-[#DDBB69]/10 p-5">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Icon name="clock" className="h-5 w-5 text-[#A85F46]" />
                  Jadwal Absensi Kerja
                </div>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#635D59] dark:text-[#B1AAA4]">
                      Absen masuk
                    </span>
                    <strong>08.00–09.30</strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#635D59] dark:text-[#B1AAA4]">
                      Absen pulang
                    </span>
                    <strong>16.30–18.00</strong>
                  </div>
                </div>
              </div>
            </aside>

            {/* CONTENT */}
            <div className="flex flex-col gap-7 lg:col-span-8">
              {/* FORM CARD */}
              <div className="rounded-2xl border border-[#E3DAD3] bg-white p-5 shadow-sm sm:p-8 dark:border-[#3D3833] dark:bg-[#24211E]">
                <div className="flex flex-col justify-between gap-4 border-b border-[#E3DAD3] pb-6 sm:flex-row sm:items-center dark:border-[#3D3833]">
                  <div>
                    <h1 className="font-[Plus_Jakarta_Sans,sans-serif] text-2xl font-bold tracking-tight">
                      Absensi Kerja
                    </h1>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                      Catat kehadiran kerja harian Anda dengan
                      mengunggah foto bukti kehadiran.
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 self-start rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-3 py-2 text-xs font-semibold dark:border-[#3D3833] dark:bg-[#2C2824] sm:self-auto">
                    <Icon
                      name="clock"
                      className="h-4 w-4 text-[#A85F46] dark:text-[#D97B5E]"
                    />
                    {currentDate
                      ? `${formatDate(currentDate)} • ${formatTime(currentDate)} WIB`
                      : "Memuat waktu..."}
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                  {/* PESERTA */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E3DAD3] bg-[#F2E8DC] p-4 dark:border-[#3D3833] dark:bg-[#2C2824]">
                    <p className="text-xs leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                      Peserta:{" "}
                      <strong className="text-[#302C28] dark:text-[#F5F0EB]">
                        Peserta Kerja
                      </strong>
                      {" "}•{" "}
                      <strong className="text-[#302C28] dark:text-[#F5F0EB]">
                        Posisi Web Developer
                      </strong>
                    </p>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        submitted
                          ? "bg-[#78845B]/20 text-[#667447] dark:bg-[#8B9A6D]/20 dark:text-[#B7C68E]"
                          : "bg-[#A85F46]/15 text-[#A85F46] dark:bg-[#D97B5E]/15 dark:text-[#D97B5E]"
                      }`}
                    >
                      {submitted
                        ? "Sudah Mengirim Absensi"
                        : "Belum Absen Hari Ini"}
                    </span>
                  </div>

                  {/* JENIS DAN LOKASI */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass} htmlFor="absen-jenis">
                        Jenis Absensi
                      </label>
                      <select
                        id="absen-jenis"
                        value={attendanceType}
                        onChange={(e) => {
                          setAttendanceType(e.target.value as AttendanceType);
                          setFeedback("");
                          setFeedbackError(false);
                        }}
                        className={inputClass}
                        required
                      >
                        <option>Absen Masuk (Check-In)</option>
                        <option>Absen Pulang (Check-Out)</option>
                        <option>Izin / Sakit</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass} htmlFor="absen-lokasi">
                        Lokasi Kehadiran
                      </label>
                      <select
                        id="absen-lokasi"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className={inputClass}
                        required
                      >
                        <option value="WFO — Kantor Trillium Surabaya">
                          WFO — Kantor Trillium Surabaya
                        </option>
                        <option value="WFH — Work From Home">
                          WFH — Work From Home
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* FOTO */}
                  <div>
                    <label className={labelClass}>
                      Unggah Foto Bukti Kehadiran
                      {attendanceType === "Izin / Sakit" && (
                        <span className="ml-2 font-normal text-[#635D59]">
                          (Opsional)
                        </span>
                      )}
                    </label>

                    {!photoPreview ? (
                      <label
                        htmlFor="absen-foto"
                        className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-[#B9AFA6] bg-[#F2E8DC]/60 px-5 py-10 text-center transition hover:border-[#A85F46] hover:bg-[#F2E8DC] dark:border-[#625A52] dark:bg-[#2C2824] dark:hover:border-[#D97B5E]"
                      >
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E3DAD3] bg-white text-[#A85F46] dark:border-[#3D3833] dark:bg-[#24211E] dark:text-[#D97B5E]">
                          <Icon name="camera" className="h-7 w-7" />
                        </span>

                        <span>
                          <span className="block text-sm font-semibold">
                            Pilih foto dari perangkat atau ambil foto langsung
                          </span>
                          <span className="mt-2 block text-xs leading-5 text-[#635D59] dark:text-[#B1AAA4]">
                            Format JPG atau PNG (maks. 5 MB). Pastikan wajah
                            dan area kerja terlihat jelas.
                          </span>
                        </span>

                        <span className="mt-1 flex items-center gap-2 rounded-lg bg-[#A85F46] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#904C34]">
                          <Icon name="upload" className="h-4 w-4" />
                          Pilih Foto
                        </span>

                        <input
                          ref={fileInputRef}
                          id="absen-foto"
                          type="file"
                          accept="image/jpeg,image/png"
                          capture="user"
                          onChange={handlePhotoChange}
                          className="sr-only"
                        />
                      </label>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E3DAD3] bg-[#F2E8DC] p-4 dark:border-[#3D3833] dark:bg-[#2C2824]">
                        <div className="flex min-w-0 items-center gap-4">
                          <img
                            src={photoPreview}
                            alt="Preview foto absensi kerja"
                            className="h-16 w-16 shrink-0 rounded-lg border border-[#E3DAD3] object-cover dark:border-[#3D3833]"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">
                              {photo?.name}
                            </p>
                            <p className="mt-1 text-xs text-[#78845B] dark:text-[#B7C68E]">
                              Foto siap dikirim
                            </p>
                            <p className="mt-1 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                              {photo
                                ? (photo.size / 1024 / 1024).toFixed(2) + " MB"
                                : ""}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={removePhoto}
                          className="rounded-lg border border-[#E3DAD3] bg-white px-4 py-2 text-xs font-semibold transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
                        >
                          Ganti Foto
                        </button>
                      </div>
                    )}
                  </div>

                  {/* CATATAN */}
                  <div>
                    <label className={labelClass} htmlFor="absen-catatan">
                      Catatan Aktivitas Kerja Hari Ini (Opsional)
                    </label>
                    <textarea
                      id="absen-catatan"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Contoh: Menyelesaikan pekerjaan, melakukan koordinasi tim, dan memperbarui laporan..."
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  {/* FEEDBACK */}
                  {feedback && (
                    <div
                      role="alert"
                      className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                        feedbackError
                          ? "border-red-300 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
                          : "border-[#78845B]/40 bg-[#78845B]/10 text-[#485532] dark:border-[#8B9A6D]/40 dark:text-[#B7C68E]"
                      }`}
                    >
                      <Icon
                        name={feedbackError ? "clock" : "check"}
                        className="mt-0.5 h-5 w-5 shrink-0"
                      />
                      <p>{feedback}</p>
                    </div>
                  )}

                  {/* SUBMIT */}
                  <div className="flex justify-end border-t border-[#E3DAD3] pt-5 dark:border-[#3D3833]">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A85F46] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#904C34] focus:outline-none focus:ring-4 focus:ring-[#A85F46]/20 sm:w-auto"
                    >
                      <Icon name="check" className="h-4 w-4" />
                      Kirim Absensi Kerja
                    </button>
                  </div>
                </form>
              </div>

              {/* RIWAYAT */}
              <div className="rounded-2xl border border-[#E3DAD3] bg-white p-5 shadow-sm sm:p-8 dark:border-[#3D3833] dark:bg-[#24211E]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-[Plus_Jakarta_Sans,sans-serif] text-xl font-bold">
                    Riwayat Absensi Kerja
                  </h2>
                  <span className="rounded-full border border-[#E3DAD3] bg-[#F2E8DC] px-3 py-1.5 text-xs font-medium dark:border-[#3D3833] dark:bg-[#2C2824]">
                    {history.length} Catatan
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {history.map((record, index) => (
                    <div
                      key={`${record.date}-${index}`}
                      className="rounded-xl border border-[#E3DAD3] bg-[#F2E8DC]/60 p-4 dark:border-[#3D3833] dark:bg-[#2C2824]"
                    >
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-bold">
                              {record.date}
                            </h3>

                            <span className="rounded-full bg-[#78845B]/20 px-2.5 py-1 text-[11px] font-semibold text-[#667447] dark:bg-[#8B9A6D]/20 dark:text-[#B7C68E]">
                              {record.type}
                            </span>
                          </div>

                          <p className="mt-2 text-xs leading-5 text-[#635D59] dark:text-[#B1AAA4]">
                            {record.time} • {record.location}
                          </p>

                          {record.note && (
                            <p className="mt-2 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                              Catatan: {record.note}
                            </p>
                          )}
                        </div>

                        <span className="shrink-0 self-start rounded-lg border border-[#E3DAD3] bg-white px-3 py-2 text-xs font-medium dark:border-[#3D3833] dark:bg-[#24211E] sm:self-center">
                          {record.status}
                        </span>
                      </div>
                    </div>
                  ))}

                  {history.length === 0 && (
                    <div className="rounded-xl border border-dashed border-[#E3DAD3] p-8 text-center text-sm text-[#635D59] dark:border-[#3D3833] dark:text-[#B1AAA4]">
                      Belum ada riwayat absensi kerja.
                    </div>
                  )}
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
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-9 border-b border-[#E3DAD3] pb-9 dark:border-[#3D3833] md:grid-cols-12">
            <div className="flex flex-col gap-4 md:col-span-4">
              <div className="flex items-center gap-2">
                <img
                  src="/images/logo-galeri-magang.png"
                  alt="Logo Rumah Magang"
                  className="h-10 w-10 object-contain"
                />
                <span className="font-[Plus_Jakarta_Sans,sans-serif] font-bold">
                  Rumah Magang
                </span>
              </div>

              <p className="max-w-sm text-xs leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                Menghubungkan pencari kerja dengan peluang pekerjaan,
                perusahaan, dan lingkungan profesional untuk mendukung
                perkembangan karier.
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="mb-4 text-sm font-bold">Tautan</h3>
              <div className="flex flex-col gap-3 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                <a href="/beranda" className="hover:text-[#A85F46]">Beranda</a>
                <a href="/beranda#tahapan" className="hover:text-[#A85F46]">Tentang</a>
                <a href="/beranda#program" className="hover:text-[#A85F46]">Program</a>
                <a href="#kontak" className="hover:text-[#A85F46]">Event</a>
                <a href="#kontak" className="hover:text-[#A85F46]">FAQ</a>
              </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="mb-4 text-sm font-bold">Layanan</h3>
              <div className="flex flex-col gap-3 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                <a href="/daftar-magang" className="hover:text-[#A85F46]">Daftar Magang</a>
                <a href="/daftar-kerja" className="hover:text-[#A85F46]">Daftar Kerja</a>
                <a href="/kerja-status-pendaftaran" className="hover:text-[#A85F46]">Status Seleksi Kerja</a>
                <a href="/kerja-absensi" className="hover:text-[#A85F46]">Absensi Kerja</a>
                <a href="/profil-kerja" className="hover:text-[#A85F46]">Profil Kerja</a>
              </div>
            </div>

            <div className="md:col-span-4">
              <h3 className="mb-4 text-sm font-bold">Kontak</h3>
              <div className="space-y-3 text-xs leading-5 text-[#635D59] dark:text-[#B1AAA4]">
                <p>+62 857-0721-0207</p>
                <p>rumahmagangcorp@gmail.com</p>
                <p>
                  Trillium Office &amp; Residence, Lantai 2, Jl. Pemuda
                  No. 108–116, Kecamatan Genteng, Surabaya, Jawa Timur 60271
                </p>
                <a
                  href="#kontak"
                  className="inline-block font-semibold text-[#A85F46] hover:underline dark:text-[#D97B5E]"
                >
                  Lokasi Kami →
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
              © 2026 Rumah Magang. Semua hak dilindungi.
            </p>

            <div className="flex gap-6 text-xs text-[#635D59] dark:text-[#B1AAA4]">
              <a href="#kontak" className="hover:text-[#A85F46]">
                Kebijakan Privasi
              </a>
              <a href="#kontak" className="hover:text-[#A85F46]">
                Syarat &amp; Ketentuan
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
