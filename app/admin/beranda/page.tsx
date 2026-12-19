
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type FilterType = "Semua" | "Magang" | "Kerja";

type PriorityItem = {
  name: string;
  type: "Magang" | "Kerja";
  description: string;
  action: string;
  href: string;
  priority?: boolean;
};

const priorities: PriorityItem[] = [
  {
    name: "Amara Zoeya Putri",
    type: "Kerja",
    description:
      "Selesai Interview UI/UX Designer • Menunggu penetapan kontrak",
    action: "Tetapkan Hasil",
    href: "/admin/interview",
    priority: true,
  },
  {
    name: "Nadia Kusuma Dewi",
    type: "Magang",
    description:
      "Berkas & foto 4x6 baru masuk • Social Media & Content",
    action: "Verifikasi Berkas",
    href: "/admin/verifikasi",
  },
  {
    name: "Raka Pratama Wijaya",
    type: "Magang",
    description:
      "Template LOA siap diperbarui & diterbitkan • Frontend Dev",
    action: "Isi Template LOA",
    href: "/admin/loa-sertifikat",
  },
  {
    name: "Dimas Adi Nugroho",
    type: "Kerja",
    description:
      "Absensi foto WFO masuk 08:42 WIB • Backend Developer",
    action: "Cek Absensi",
    href: "/admin/monitoring",
  },
];

const modules = [
  {
    title: "Verifikasi Berkas",
    description: "Cek foto 4x6, PDF & catatan penolakan",
    href: "/admin/verifikasi",
  },
  {
    title: "Interview & Kelulusan",
    description: "Jadwal, pembimbing & terbit dokumen",
    href: "/admin/interview",
  },
  {
    title: "Absensi & Dokumen",
    description: "Verifikasi foto & buka kunci sertifikat",
    href: "/admin/monitoring",
  },
  {
    title: "Template LOA",
    description: "Isi & update template resmi kantor",
    href: "/admin/loa-sertifikat",
  },
];

function Icon({
  name,
  className = "w-5 h-5",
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
          <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m13.14-13.14 1.41-1.41" />
        </svg>
      );
    case "moon":
      return (
        <svg {...common}>
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
      );
    default:
      return null;
  }
}

function Dropdown({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    function closeOnOutside() {
      setOpen(false);
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex items-center gap-1.5 text-sm font-semibold text-[var(--muted)] hover:text-[var(--primary)] transition"
      >
        {title}
        <Icon
          name="chevron"
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Tutup menu"
            className="fixed inset-0 z-30 cursor-default"
          onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 top-full z-40 mt-3 w-60 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] py-1.5 shadow-xl">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-sm text-[var(--foreground)] hover:bg-[var(--surface-low)] transition"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  badge,
  variant = "neutral",
}: {
  title: string;
  value: string;
  badge: string;
  variant?: "primary" | "secondary" | "neutral";
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
      <div className="min-w-0">
        <p className="text-sm text-[var(--muted)]">{title}</p>
        <p className="mt-1 text-xl font-bold tracking-tight text-[var(--foreground)]">
          {value}
        </p>
      </div>

      <span
        className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
          variant === "primary"
            ? "bg-[var(--primary)] text-white"
            : variant === "secondary"
              ? "bg-[var(--secondary)] text-white"
              : "border border-[var(--border)] bg-[var(--surface-low)] text-[var(--foreground)]"
        }`}
      >
        {badge}
      </span>
    </div>
  );
}

export default function AdminBerandaPage() {
  const [dark, setDark] = useState(false);
  const [filter, setFilter] = useState<FilterType>("Semua");

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const isDark = savedTheme === "dark";

    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("rumah-magang-theme", next ? "dark" : "light");
  }

  const filteredPriorities =
    filter === "Semua"
      ? priorities
      : priorities.filter((item) => item.type === filter);

  return (
    <main
      className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors"
      style={{
        ["--background" as string]: dark ? "#1A1816" : "#F6ECE0",
        ["--card" as string]: dark ? "#24211E" : "#FFFFFF",
        ["--surface-low" as string]: dark ? "#2C2824" : "#F2E8DC",
        ["--foreground" as string]: dark ? "#F5F0EB" : "#302C28",
        ["--muted" as string]: dark ? "#B1AAA4" : "#635D59",
        ["--border" as string]: dark ? "#3D3833" : "#E3DAD3",
        ["--primary" as string]: dark ? "#D97B5E" : "#A85F46",
        ["--secondary" as string]: dark ? "#8B9A6D" : "#78845B",
      }}
    >
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/admin/beranda" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden">
              <img
                src="/images/logo-galeri-magang.png"
                alt="Logo Rumah Magang"
                className="h-full w-full object-contain"
              />
            </div>

            <span className="font-[family-name:var(--font-plus-jakarta)] text-base font-bold tracking-tight">
              Rumah Magang
            </span>

            <span className="hidden rounded-full bg-[var(--secondary)] px-2.5 py-1 text-xs font-semibold text-white sm:inline-flex">
              Admin
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            <Link
              href="/admin/beranda"
              className="text-sm font-semibold text-[var(--primary)]"
            >
              Dashboard
            </Link>

            <Dropdown
              title="Seleksi"
              items={[
                { label: "Verifikasi Berkas", href: "/admin/verifikasi" },
                { label: "Interview & Kelulusan", href: "/admin/interview" },
              ]}
            />

            <Dropdown
              title="Pengelolaan"
              items={[
                { label: "Absensi & Dokumen", href: "/admin/monitoring" },
                { label: "Template LOA & Sertifikat", href: "/admin/loa-sertifikat" },
              ]}
            />

            <Link
              href="/admin/lowongan"
              className="text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--primary)]"
            >
              Lowongan
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] transition hover:bg-[var(--surface-low)]"
            >
              <Icon name={dark ? "sun" : "moon"} className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-bold text-white">
                AD
              </span>
              <span className="hidden text-sm font-semibold sm:inline">
                Admin HR
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {/* TITLE */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold tracking-tight sm:text-3xl">
              Beranda Panel Admin
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">
              Ringkasan operasional pendaftar Magang & Kerja, jadwal interview,
              absensi foto harian, dan penerbitan dokumen resmi.
            </p>
          </div>

          <span className="w-fit rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs font-semibold text-[var(--muted)]">
            Rabu, 2 Des 2026 • Sistem Aktif
          </span>
        </div>

        {/* KPI */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Verifikasi Berkas"
            value="12 Pendaftar"
            badge="Prioritas"
            variant="primary"
          />
          <StatCard
            title="Jadwal Interview"
            value="8 Kandidat"
            badge="Minggu Ini"
          />
          <StatCard
            title="Peserta & Karyawan"
            value="32 Aktif"
            badge="24 Hadir"
            variant="secondary"
          />
          <StatCard
            title="Template & Dokumen"
            value="5 Menunggu"
            badge="LOA & Sertif"
          />
        </div>

        {/* WORKSPACE */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* PRIORITAS */}
          <section className="flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7 lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold">Antrean Prioritas Hari Ini</h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Tugas terbaru dari jalur Magang & Kerja yang perlu ditindaklanjuti.
                </p>
              </div>

              <div className="flex w-fit gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-low)] p-1">
                {(["Semua", "Magang", "Kerja"] as FilterType[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`rounded-md px-3 py-2 text-xs font-semibold transition ${
                      filter === item
                        ? "bg-[var(--primary)] text-white"
                        : "text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {filteredPriorities.map((item) => (
                <article
                  key={item.name}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-low)] p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)] text-white">
                      <Icon name="user" />
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold">{item.name}</h3>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            item.type === "Kerja"
                              ? "bg-[var(--primary)] text-white"
                              : "bg-[var(--secondary)] text-white"
                          }`}
                        >
                          {item.type}
                        </span>
                      </div>

                      <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={item.href}
                    className={`shrink-0 rounded-lg px-4 py-2.5 text-center text-xs font-bold transition ${
                      item.priority
                        ? "bg-[var(--primary)] text-white hover:opacity-90"
                        : "border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--primary)]"
                    }`}
                  >
                    {item.action}
                  </Link>
                </article>
              ))}

              {filteredPriorities.length === 0 && (
                <p className="py-8 text-center text-sm text-[var(--muted)]">
                  Tidak ada antrean untuk kategori ini.
                </p>
              )}
            </div>
          </section>

          {/* SIDEBAR */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* MODULES */}
            <section className="flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7">
              <h2 className="text-xl font-bold">Modul Panel Admin</h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {modules.map((module) => (
                  <Link
                    key={module.href}
                    href={module.href}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface-low)] p-4 transition hover:border-[var(--primary)]"
                  >
                    <h3 className="text-sm font-bold">{module.title}</h3>
                    <p className="mt-1.5 text-xs leading-5 text-[var(--muted)]">
                      {module.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            {/* ATTENDANCE */}
            <section className="flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-bold">Kehadiran Hari Ini</h2>
                <span className="rounded-full bg-[var(--secondary)] px-3 py-1.5 text-xs font-bold text-white">
                  86% Hadir
                </span>
              </div>

              <div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[var(--surface-low)]">
                  <div className="h-full w-[86%] rounded-full bg-[var(--secondary)]" />
                </div>
                <p className="mt-2 text-xs leading-5 text-[var(--muted)]">
                  24 dari 28 peserta aktif telah mengunggah foto absensi WFO hari ini.
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-4">
                <h3 className="text-sm font-bold">Aktivitas Terbaru</h3>

                <p className="text-xs leading-5 text-[var(--muted)]">
                  • LOA 042/LOA-RM/XII/2026 diterbitkan ke Amara Zoeya Putri
                </p>

                <p className="text-xs leading-5 text-[var(--muted)]">
                  • Undangan interview dikirim ke Raka Pratama Wijaya
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
