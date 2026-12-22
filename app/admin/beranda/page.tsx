"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type FilterType = "Semua" | "Magang" | "Kerja";

type Application = {
  id: number;
  nama: string;
  email: string;
  application_type: "magang" | "kerja";
  position: string;
  institution: string;
  status: "pending" | "diterima" | "ditolak";
  created_at: string;
};

const modules = [
  {
    title: "Verifikasi Berkas",
    description: "Cek foto, dokumen PDF dan data pendaftar",
    href: "/admin/verifikasi",
  },
  {
    title: "Interview & Kelulusan",
    description: "Jadwal interview dan hasil seleksi",
    href: "/interview",
  },
  {
    title: "Absensi & Dokumen",
    description: "Monitoring kehadiran dan dokumen peserta",
    href: "/admin/monitoring",
  },
  {
    title: "Template LOA",
    description: "Pengelolaan LOA dan sertifikat",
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
      return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m13.14-13.14 1.41-1.41" /></svg>;
    case "moon":
      return <svg {...common}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>;
    case "chevron":
      return <svg {...common}><path d="m6 9 6 6 6-6" /></svg>;
    case "user":
      return <svg {...common}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></svg>;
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
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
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
        <Icon name="chevron" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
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
        <p className="mt-1 text-xl font-bold tracking-tight text-[var(--foreground)]">{value}</p>
      </div>
      <span className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
        variant === "primary"
          ? "bg-[var(--primary)] text-white"
          : variant === "secondary"
            ? "bg-[var(--secondary)] text-white"
            : "border border-[var(--border)] bg-[var(--surface-low)] text-[var(--foreground)]"
      }`}>
        {badge}
      </span>
    </div>
  );
}

function statusLabel(status: Application["status"]) {
  if (status === "diterima") return "Diterima";
  if (status === "ditolak") return "Ditolak";
  return "Pending";
}

export default function AdminBerandaPage() {
  const [dark, setDark] = useState(false);
  const [filter, setFilter] = useState<FilterType>("Semua");
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [todayLabel, setTodayLabel] = useState("");

  useEffect(() => {
    setTodayLabel(
      new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    );

    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const isDark = savedTheme === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadApplications() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/admin/applications", {
          cache: "no-store",
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Gagal mengambil data pendaftar.");
        }

        if (active) setApplications(data.applications || []);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadApplications();
    return () => {
      active = false;
    };
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("rumah-magang-theme", next ? "dark" : "light");
  }

  const total = applications.length;
  const pending = applications.filter((item) => item.status === "pending").length;
  const accepted = applications.filter((item) => item.status === "diterima").length;
  const rejected = applications.filter((item) => item.status === "ditolak").length;

  const filteredApplications = applications.filter((item) => {
    if (filter === "Magang") return item.application_type === "magang";
    if (filter === "Kerja") return item.application_type === "kerja";
    return true;
  });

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
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/admin/beranda" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden">
              <img src="/images/logo-galeri-magang.png" alt="Logo Rumah Magang" className="h-full w-full object-contain" />
            </div>
            <span className="font-[family-name:var(--font-plus-jakarta)] text-base font-bold tracking-tight">Rumah Magang</span>
            <span className="hidden rounded-full bg-[var(--secondary)] px-2.5 py-1 text-xs font-semibold text-white sm:inline-flex">Admin</span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            <Link href="/admin/beranda" className="text-sm font-semibold text-[var(--primary)]">Dashboard</Link>
            <Dropdown title="Seleksi" items={[
              { label: "Verifikasi Berkas", href: "/admin/verifikasi" },
              { label: "Interview & Kelulusan", href: "/interview" },
            ]} />
            <Dropdown title="Pengelolaan" items={[
              { label: "Absensi & Dokumen", href: "/admin/monitoring" },
              { label: "Template LOA & Sertifikat", href: "/admin/loa-sertifikat" },
            ]} />
            <Link href="/admin/lowongan" className="text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--primary)]">Lowongan</Link>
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
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-bold text-white">AD</span>
              <span className="hidden text-sm font-semibold sm:inline">Admin HR</span>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold tracking-tight sm:text-3xl">Beranda Panel Admin</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">
              Ringkasan operasional pendaftar Magang & Kerja, status seleksi, dan pengelolaan peserta.
            </p>
          </div>
          <span className="w-fit rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs font-semibold text-[var(--muted)]">
            {todayLabel || "Memuat tanggal..."} • Sistem Aktif
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Pendaftar" value={`${total} Pendaftar`} badge="Semua Data" variant="primary" />
          <StatCard title="Menunggu Verifikasi" value={`${pending} Pendaftar`} badge="Pending" />
          <StatCard title="Diterima" value={`${accepted} Pendaftar`} badge="Lolos Seleksi" variant="secondary" />
          <StatCard title="Ditolak" value={`${rejected} Pendaftar`} badge="Tidak Lolos" />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <section className="flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7 lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold">Antrean Pendaftar</h2>
                <p className="mt-1 text-sm text-[var(--muted)]">Data pendaftaran terbaru dari database.</p>
              </div>
              <div className="flex w-fit gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-low)] p-1">
                {(["Semua", "Magang", "Kerja"] as FilterType[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`rounded-md px-3 py-2 text-xs font-semibold transition ${
                      filter === item ? "bg-[var(--primary)] text-white" : "text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <p className="py-8 text-center text-sm text-[var(--muted)]">Memuat data pendaftar...</p>
            ) : error ? (
              <p className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">{error}</p>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredApplications.map((item) => (
                  <article key={`${item.application_type}-${item.id}`} className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-low)] p-4 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)] text-white">
                        <Icon name="user" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold">{item.nama}</h3>
                          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            item.application_type === "kerja" ? "bg-[var(--primary)] text-white" : "bg-[var(--secondary)] text-white"
                          }`}>
                            {item.application_type === "magang" ? "Magang" : "Kerja"}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                          {item.position} • {item.institution}
                        </p>
                        <p className="text-xs text-[var(--muted)]">
                          {new Date(item.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                          {" • "}{item.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        item.status === "diterima"
                          ? "bg-green-100 text-green-800"
                          : item.status === "ditolak"
                            ? "bg-red-100 text-red-800"
                            : "border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
                      }`}>
                        {statusLabel(item.status)}
                      </span>
                      <Link href="/admin/verifikasi" className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2.5 text-xs font-bold text-[var(--foreground)] transition hover:border-[var(--primary)]">
                        Detail
                      </Link>
                    </div>
                  </article>
                ))}

                {filteredApplications.length === 0 && (
                  <p className="py-8 text-center text-sm text-[var(--muted)]">
                    {applications.length === 0 ? "Belum ada data pendaftar." : "Tidak ada pendaftar untuk kategori ini."}
                  </p>
                )}
              </div>
            )}
          </section>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <section className="flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7">
              <h2 className="text-xl font-bold">Modul Panel Admin</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {modules.map((module) => (
                  <Link key={module.href} href={module.href} className="rounded-xl border border-[var(--border)] bg-[var(--surface-low)] p-4 transition hover:border-[var(--primary)]">
                    <h3 className="text-sm font-bold">{module.title}</h3>
                    <p className="mt-1.5 text-xs leading-5 text-[var(--muted)]">{module.description}</p>
                  </Link>
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm sm:p-7">
              <h2 className="text-xl font-bold">Ringkasan Seleksi</h2>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--muted)]">Magang</span>
                <strong>{applications.filter((item) => item.application_type === "magang").length} pendaftar</strong>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-low)]">
                <div className="h-full rounded-full bg-[var(--secondary)]" style={{ width: `${total ? applications.filter((item) => item.application_type === "magang").length / total * 100 : 0}%` }} />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--muted)]">Kerja</span>
                <strong>{applications.filter((item) => item.application_type === "kerja").length} pendaftar</strong>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-low)]">
                <div className="h-full rounded-full bg-[var(--primary)]" style={{ width: `${total ? applications.filter((item) => item.application_type === "kerja").length / total * 100 : 0}%` }} />
              </div>
              <p className="border-t border-[var(--border)] pt-4 text-xs leading-5 text-[var(--muted)]">
                Ringkasan ini dihitung dari seluruh data pendaftaran yang tersimpan di database.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
