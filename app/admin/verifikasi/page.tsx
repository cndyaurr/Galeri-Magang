"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Status = "pending" | "diterima" | "ditolak";
type Filter = "semua" | "magang" | "kerja";

type Application = {
  id: number;
  nama: string;
  email: string;
  application_type: "magang" | "kerja";
  position: string;
  institution: string;
  status: Status;
  created_at: string;
};

type Detail = {
  id: number;
  nama: string;
  email: string;
  status: Status;
  photo_available: boolean;
  documents: Record<string, boolean>;
  [key: string]: unknown;
};

const documentLabels: Record<string, string> = {
  cv: "Curriculum Vitae (CV)",
  ktp: "Kartu Tanda Penduduk (KTP)",
  kk: "Kartu Keluarga (KK)",
  ijazah: "Ijazah",
  surat: "Surat Pengantar",
  proposal: "Proposal Magang",
};

const fieldLabels: Record<string, string> = {
  nama: "Nama Lengkap",
  email: "Email",
  nik: "NIK",
  tanggal_lahir: "Tanggal Lahir",
  jurusan: "Jurusan",
  asal_instansi: "Asal Instansi",
  jenis_kelamin: "Jenis Kelamin",
  semester: "Semester",
  domisili: "Domisili",
  telepon: "Nomor Telepon",
  pembimbing: "Nama Pembimbing",
  telepon_pembimbing: "Telepon Pembimbing",
  mulai_magang: "Mulai Magang",
  selesai_magang: "Selesai Magang",
  program_studi: "Program Studi",
  posisi_dilamar: "Posisi Dilamar",
  pendidikan: "Pendidikan Terakhir",
  usia: "Usia",
  status: "Status",
  created_at: "Tanggal Pendaftaran",
};

function labelStatus(status: Status) {
  if (status === "diterima") return "Diterima";
  if (status === "ditolak") return "Ditolak";
  return "Menunggu Verifikasi";
}

function formatValue(value: unknown) {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "boolean") return value ? "Ya" : "Tidak";
  if (typeof value === "object") return "-";
  if (typeof value === "string" && value.includes("T")) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }
  }
  return String(value);
}

export default function AdminVerifikasiPage() {
  const [dark, setDark] = useState(false);
  const [filter, setFilter] = useState<Filter>("semua");
  const [search, setSearch] = useState("");
  const [applications, setApplications] = useState<Application[]>([]);
  const [selected, setSelected] = useState<Application | null>(null);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const isDark = savedTheme === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/applications", {
        cache: "no-store",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal mengambil daftar pendaftar.");
      }

      const items: Application[] = data.applications || [];
      setApplications(items);

      setSelected((current) => {
        if (!current) return items[0] || null;
        return items.find(
          (item) =>
            item.id === current.id &&
            item.application_type === current.application_type,
        ) || items[0] || null;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const loadDetail = useCallback(async (item: Application) => {
    setSelected(item);
    setDetail(null);
    setDetailLoading(true);
    setNotice("");

    try {
      const params = new URLSearchParams({
        type: item.application_type,
        id: String(item.id),
      });

      const response = await fetch(
        `/api/admin/application-detail?${params.toString()}`,
        { cache: "no-store" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal mengambil detail pendaftar.");
      }

      setDetail(data.application);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Gagal mengambil detail.");
    } finally {
      setDetailLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selected && !detail && !detailLoading) {
      loadDetail(selected);
    }
  }, [selected, detail, detailLoading, loadDetail]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("rumah-magang-theme", next ? "dark" : "light");
  }

  async function updateStatus(status: Status) {
    if (!selected || saving) return;

    const confirmation =
      status === "diterima"
        ? "Terima pendaftaran ini?"
        : status === "ditolak"
          ? "Tolak pendaftaran ini?"
          : "Kembalikan status ke menunggu verifikasi?";

    if (!window.confirm(confirmation)) return;

    setSaving(true);
    setNotice("");

    try {
      const response = await fetch("/api/admin/application-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: selected.application_type,
          id: selected.id,
          status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal memperbarui status.");
      }

      setNotice(data.message || "Status berhasil diperbarui.");
      await loadApplications();

      const updated = { ...selected, status };
      setSelected(updated);
      setDetail((current) => current ? { ...current, status } : current);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setSaving(false);
    }
  }

  const filteredApplications = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return applications.filter((item) => {
      const matchesType =
        filter === "semua" || item.application_type === filter;
      const matchesSearch =
        !keyword ||
        item.nama.toLowerCase().includes(keyword) ||
        item.email.toLowerCase().includes(keyword) ||
        item.position.toLowerCase().includes(keyword);

      return matchesType && matchesSearch;
    });
  }, [applications, filter, search]);

  const fileUrl = (field: string) => {
    if (!selected) return "#";
    const params = new URLSearchParams({
      type: selected.application_type,
      id: String(selected.id),
      field,
    });
    return `/api/admin/application-file?${params.toString()}`;
  };

  const visibleFields = detail
    ? Object.entries(detail).filter(
        ([key, value]) =>
          !["id", "user_id", "photo_available", "documents"].includes(key) &&
          value !== null &&
          value !== undefined,
      )
    : [];

  return (
    <main
      className="min-h-screen bg-[var(--background)] text-[var(--foreground)]"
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
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/admin/beranda" className="flex items-center gap-2.5">
            <img
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              className="h-10 w-10 object-contain"
            />
            <span className="font-[family-name:var(--font-plus-jakarta)] font-bold">
              Rumah Magang
            </span>
            <span className="rounded-full bg-[var(--secondary)] px-2.5 py-1 text-xs font-semibold text-white">
              Admin
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <Link href="/admin/beranda" className="text-[var(--muted)] hover:text-[var(--primary)]">
              Dashboard
            </Link>
            <Link href="/admin/verifikasi" className="text-[var(--primary)]">
              Verifikasi Berkas
            </Link>
            <Link href="/interview" className="text-[var(--muted)] hover:text-[var(--primary)]">
              Interview
            </Link>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Link href="/admin/beranda" className="text-sm font-semibold text-[var(--primary)]">
              ← Kembali ke Dashboard
            </Link>
            <h1 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold sm:text-3xl">
              Verifikasi Berkas Pendaftar
            </h1>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Periksa data dan dokumen pendaftar magang maupun kerja.
            </p>
          </div>

          <button
            type="button"
            onClick={loadApplications}
            disabled={loading}
            className="w-fit rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm font-semibold hover:border-[var(--primary)] disabled:opacity-50"
          >
            ↻ Perbarui Data
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total Pendaftar", value: applications.length },
            { label: "Menunggu Verifikasi", value: applications.filter((a) => a.status === "pending").length },
            { label: "Sudah Diputuskan", value: applications.filter((a) => a.status !== "pending").length },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
              <p className="text-sm text-[var(--muted)]">{stat.label}</p>
              <p className="mt-2 text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {error && (
          <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <section className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5 lg:col-span-5">
            <div>
              <h2 className="text-lg font-bold">Daftar Pendaftar</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Pilih pendaftar untuk melihat detail berkas.
              </p>
            </div>

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari nama, email, atau posisi..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-low)] px-4 py-3 text-sm outline-none focus:border-[var(--primary)]"
            />

            <div className="flex flex-wrap gap-2">
              {(["semua", "magang", "kerja"] as Filter[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-3 py-2 text-xs font-bold capitalize ${
                    filter === item
                      ? "bg-[var(--primary)] text-white"
                      : "border border-[var(--border)] text-[var(--muted)]"
                  }`}
                >
                  {item === "semua" ? "Semua" : item}
                </button>
              ))}
            </div>

            {loading ? (
              <p className="py-8 text-center text-sm text-[var(--muted)]">Memuat pendaftar...</p>
            ) : filteredApplications.length === 0 ? (
              <p className="py-8 text-center text-sm text-[var(--muted)]">
                Tidak ada pendaftar yang cocok.
              </p>
            ) : (
              <div className="max-h-[720px] space-y-2 overflow-y-auto pr-1">
                {filteredApplications.map((item) => {
                  const active =
                    selected?.id === item.id &&
                    selected.application_type === item.application_type;

                  return (
                    <button
                      key={`${item.application_type}-${item.id}`}
                      type="button"
                      onClick={() => loadDetail(item)}
                      className={`w-full rounded-xl border p-4 text-left transition ${
                        active
                          ? "border-[var(--primary)] bg-[var(--surface-low)]"
                          : "border-[var(--border)] hover:border-[var(--primary)]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-bold">{item.nama}</p>
                          <p className="mt-1 truncate text-xs text-[var(--muted)]">{item.email}</p>
                          <p className="mt-2 text-xs text-[var(--muted)]">
                            {item.application_type === "magang" ? "Magang" : "Kerja"} • {item.position}
                          </p>
                        </div>
                        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                          item.status === "diterima"
                            ? "bg-green-100 text-green-800"
                            : item.status === "ditolak"
                              ? "bg-red-100 text-red-800"
                              : "bg-amber-100 text-amber-800"
                        }`}>
                          {labelStatus(item.status)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          <section className="min-w-0 space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6 lg:col-span-7">
            {!selected ? (
              <div className="py-20 text-center text-sm text-[var(--muted)]">
                Pilih pendaftar untuk melihat detail.
              </div>
            ) : detailLoading ? (
              <div className="py-20 text-center text-sm text-[var(--muted)]">
                Memuat detail pendaftar...
              </div>
            ) : !detail ? (
              <div className="py-20 text-center text-sm text-[var(--muted)]">
                Detail belum dapat ditampilkan. {notice}
              </div>
            ) : (
              <>
                <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                      Detail Pendaftaran {selected.application_type}
                    </span>
                    <h2 className="mt-2 text-xl font-bold">{detail.nama}</h2>
                    <p className="mt-1 text-sm text-[var(--muted)]">{detail.email}</p>
                  </div>
                  <span className="w-fit rounded-full bg-[var(--surface-low)] px-3 py-2 text-xs font-bold">
                    {labelStatus(detail.status)}
                  </span>
                </div>

                {notice && (
                  <p className="rounded-xl border border-[var(--border)] bg-[var(--surface-low)] p-3 text-sm">
                    {notice}
                  </p>
                )}

                <div>
                  <h3 className="mb-3 font-bold">Foto Pendaftar</h3>
                  {detail.photo_available ? (
                    <div className="space-y-3">
                      <img
                        src={fileUrl("photo")}
                        alt={`Foto ${detail.nama}`}
                        className="max-h-72 max-w-full rounded-xl border border-[var(--border)] object-contain"
                      />
                      <a
                        href={fileUrl("photo")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-sm font-semibold text-[var(--primary)] hover:underline"
                      >
                        Buka foto di tab baru ↗
                      </a>
                    </div>
                  ) : (
                    <p className="rounded-xl bg-[var(--surface-low)] p-4 text-sm text-[var(--muted)]">
                      Foto belum diunggah.
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="mb-3 font-bold">Informasi Pendaftar</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {visibleFields.map(([key, value]) => (
                      <div key={key} className="min-w-0 rounded-xl bg-[var(--surface-low)] p-3">
                        <p className="text-xs text-[var(--muted)]">
                          {fieldLabels[key] || key.replaceAll("_", " ")}
                        </p>
                        <p className="mt-1 break-words text-sm font-semibold">
                          {formatValue(value)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 font-bold">Dokumen Persyaratan</h3>
                  <div className="space-y-2">
                    {Object.entries(detail.documents || {}).map(([key, available]) => (
                      <div
                        key={key}
                        className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--border)] p-3 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="text-sm font-semibold">
                            {documentLabels[key] || key.toUpperCase()}
                          </p>
                          <p className="mt-1 text-xs text-[var(--muted)]">
                            {available ? "Dokumen tersedia" : "Belum diunggah"}
                          </p>
                        </div>
                        {available ? (
                          <a
                            href={fileUrl(key)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-fit rounded-lg bg-[var(--primary)] px-3 py-2 text-xs font-bold text-white hover:opacity-90"
                          >
                            Buka Dokumen ↗
                          </a>
                        ) : (
                          <span className="text-xs text-[var(--muted)]">Tidak tersedia</span>
                        )}
                      </div>
                    ))}
                    {Object.keys(detail.documents || {}).length === 0 && (
                      <p className="rounded-xl bg-[var(--surface-low)] p-4 text-sm text-[var(--muted)]">
                        Tidak ada informasi dokumen.
                      </p>
                    )}
                  </div>
                </div>

                <div className="border-t border-[var(--border)] pt-5">
                  <h3 className="font-bold">Keputusan Verifikasi</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Perubahan status akan langsung disimpan ke database.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={saving || detail.status === "diterima"}
                      onClick={() => updateStatus("diterima")}
                      className="rounded-xl bg-[var(--secondary)] px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {saving ? "Menyimpan..." : "Terima Pendaftar"}
                    </button>
                    <button
                      type="button"
                      disabled={saving || detail.status === "ditolak"}
                      onClick={() => updateStatus("ditolak")}
                      className="rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Tolak Pendaftar
                    </button>
                    {detail.status !== "pending" && (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => updateStatus("pending")}
                        className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-bold disabled:opacity-40"
                      >
                        Kembalikan ke Pending
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}
