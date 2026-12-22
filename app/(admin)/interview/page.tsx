"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Candidate = {
  id: string;
  application_id: number;
  application_type: "magang" | "kerja";
  name: string;
  email: string;
  type: "Magang" | "Kerja";
  position: string;
  institution: string;
  number: string;
  status: string;
  interview_date: string | null;
  interview_time: string | null;
  interview_location: string | null;
  supervisor: string | null;
  duration: string | null;
  initial_document: string | null;
};

type Filter = "Semua" | "Magang" | "Kerja";

const inputClass =
  "w-full rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-3 py-2.5 text-sm text-[#302C28] outline-none transition focus:border-[#A85F46] focus:ring-2 focus:ring-[#A85F46]/20 dark:border-[#3D3833] dark:bg-[#2C2824] dark:text-[#F5F0EB]";

const labelClass =
  "mb-1.5 block text-sm font-semibold text-[#302C28] dark:text-[#F5F0EB]";

const statusLabels: Record<string, string> = {
  belum_dijadwalkan: "Belum Dijadwalkan",
  undangan_terkirim: "Undangan Terkirim",
  selesai: "Selesai Interview",
  lulus: "Lulus & Aktif",
  ditolak: "Ditolak",
};

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

function statusStyle(status: string) {
  if (status === "lulus") return "bg-[#78845B] text-white";
  if (status === "ditolak") return "bg-[#BA1A1A] text-white";
  if (status === "selesai") return "bg-[#526C91] text-white";
  return "bg-[#A85F46] text-white";
}

export default function AdminInterviewPage() {
  const [dark, setDark] = useState(true);
  const [themeReady, setThemeReady] = useState(false);
  const [filter, setFilter] = useState<Filter>("Semua");
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const [interviewDate, setInterviewDate] = useState("");
  const [interviewTime, setInterviewTime] = useState("");
  const [interviewLocation, setInterviewLocation] = useState("");
  const [supervisor, setSupervisor] = useState("");
  const [duration, setDuration] = useState("");
  const [initialDocument, setInitialDocument] = useState("");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("rumah-magang-theme");
    setDark(savedTheme ? savedTheme === "dark" : true);
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    window.document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("rumah-magang-theme", dark ? "dark" : "light");
  }, [dark, themeReady]);

  const loadCandidates = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/interviews", {
        method: "GET",
        cache: "no-store",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal mengambil data kandidat.");
      }

      const items: Candidate[] = data.candidates ?? [];
      setCandidates(items);
      setSelectedId((current) =>
        items.some((item) => item.id === current)
          ? current
          : items[0]?.id ?? "",
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal mengambil data interview.",
      );
    } finally {
      if (showLoading) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCandidates();
  }, [loadCandidates]);

  const selectedCandidate = useMemo(
    () => candidates.find((candidate) => candidate.id === selectedId) ?? null,
    [candidates, selectedId],
  );

  useEffect(() => {
    if (!selectedCandidate) {
      setInterviewDate("");
      setInterviewTime("");
      setInterviewLocation("");
      setSupervisor("");
      setDuration("");
      setInitialDocument("");
      return;
    }

    setInterviewDate(selectedCandidate.interview_date ?? "");
    setInterviewTime(selectedCandidate.interview_time ?? "");
    setInterviewLocation(selectedCandidate.interview_location ?? "");
    setSupervisor(selectedCandidate.supervisor ?? "");
    setDuration(selectedCandidate.duration ?? "");
    setInitialDocument(selectedCandidate.initial_document ?? "");
  }, [selectedCandidate]);

  const filteredCandidates = candidates.filter(
    (candidate) => filter === "Semua" || candidate.type === filter,
  );

  const summary = {
    ready: candidates.filter((item) => item.status === "belum_dijadwalkan").length,
    invited: candidates.filter((item) => item.status === "undangan_terkirim").length,
    completed: candidates.filter((item) => item.status === "selesai").length,
    passed: candidates.filter((item) => item.status === "lulus").length,
    rejected: candidates.filter((item) => item.status === "ditolak").length,
  };

  async function saveInterview(nextStatus?: string) {
    if (!selectedCandidate) return;

    if (
      nextStatus === "undangan_terkirim" &&
      (!interviewDate || !interviewTime.trim() || !interviewLocation.trim())
    ) {
      setError("Isi tanggal, jam, dan lokasi interview sebelum mengirim undangan.");
      setNotice("");
      return;
    }

    setSaving(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch("/api/admin/interviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: selectedCandidate.application_type,
          id: selectedCandidate.application_id,
          interview_date: interviewDate || null,
          interview_time: interviewTime.trim() || null,
          interview_location: interviewLocation.trim() || null,
          supervisor: supervisor.trim() || null,
          duration: duration.trim() || null,
          initial_document: initialDocument.trim() || null,
          status: nextStatus ?? selectedCandidate.status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal menyimpan data interview.");
      }

      setNotice(data.message || "Data interview berhasil disimpan.");
      await loadCandidates(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat menyimpan.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F6ECE0] font-[Inter,sans-serif] text-[#302C28] transition-colors dark:bg-[#1A1816] dark:text-[#F5F0EB]">
      <header className="sticky top-0 z-40 border-b border-[#E3DAD3] bg-[#F6ECE0]/95 backdrop-blur dark:border-[#3D3833] dark:bg-[#1A1816]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/admin/beranda" className="flex shrink-0 items-center gap-2">
            <img
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              className="h-10 w-10 object-contain"
            />
            <span className="font-bold tracking-tight">Rumah Magang</span>
            <span className="hidden rounded-full bg-[#78845B] px-2.5 py-1 text-xs font-semibold text-white sm:inline-flex">
              Admin
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link
              href="/admin/beranda"
              className="text-[#635D59] transition hover:text-[#A85F46] dark:text-[#B1AAA4]"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/verifikasi"
              className="text-[#635D59] transition hover:text-[#A85F46] dark:text-[#B1AAA4]"
            >
              Verifikasi Berkas
            </Link>
            <span className="font-semibold text-[#A85F46] dark:text-[#D97B5E]">
              Interview & Kelulusan
            </span>
          </nav>

          <button
            onClick={() => setDark((value) => !value)}
            aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3DAD3] bg-white dark:border-[#3D3833] dark:bg-[#24211E]"
          >
            {dark ? "☀" : "☾"}
          </button>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <section className="flex flex-col gap-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Seleksi Interview & Kelulusan
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                Atur jadwal interview, tetapkan pembimbing, dan simpan hasil
                seleksi pendaftar Magang & Kerja.
              </p>
            </div>
            <span className="w-fit rounded-full border border-[#E3DAD3] bg-white px-3 py-1.5 text-xs font-semibold dark:border-[#3D3833] dark:bg-[#24211E]">
              {candidates.length} Kandidat Terverifikasi
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "Siap Dijadwalkan", value: summary.ready, tag: "Belum dijadwalkan", color: "bg-[#A85F46]" },
              { label: "Undangan Terkirim", value: summary.invited, tag: "Menunggu interview", color: "bg-[#526C91]" },
              { label: "Selesai Interview", value: summary.completed + summary.passed + summary.rejected, tag: "Hasil seleksi", color: "bg-[#78845B]" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E3DAD3] bg-white p-5 dark:border-[#3D3833] dark:bg-[#24211E]"
              >
                <div>
                  <p className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold">{item.value} Kandidat</p>
                </div>
                <span className={`${item.color} rounded-full px-3 py-1.5 text-xs font-semibold text-white`}>
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </section>

        {error && (
          <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
            {error}
          </div>
        )}

        {notice && (
          <div role="status" className="rounded-lg border border-[#78845B]/40 bg-[#78845B]/10 p-3 text-sm text-[#52603B] dark:text-[#C4D49B]">
            {notice}
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <aside className="flex flex-col gap-5 rounded-xl border border-[#E3DAD3] bg-white p-5 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Kandidat Seleksi</h2>
              <button
                type="button"
                onClick={() => void loadCandidates()}
                disabled={loading}
                className="rounded-lg border border-[#E3DAD3] px-3 py-2 text-xs font-semibold hover:bg-[#F2E8DC] disabled:opacity-50 dark:border-[#3D3833] dark:hover:bg-[#34302C]"
              >
                {loading ? "Memuat..." : "Muat Ulang"}
              </button>
            </div>

            <div className="flex rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] p-1 dark:border-[#3D3833] dark:bg-[#2C2824]">
              {(["Semua", "Magang", "Kerja"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    filter === item
                      ? "bg-[#A85F46] text-white dark:bg-[#D97B5E] dark:text-[#1A1816]"
                      : "text-[#635D59] hover:text-[#A85F46] dark:text-[#B1AAA4]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              {loading && (
                <p className="rounded-lg bg-[#F2E8DC] p-4 text-sm dark:bg-[#2C2824]">
                  Memuat kandidat dari database...
                </p>
              )}

              {!loading && filteredCandidates.map((candidate) => {
                const active = candidate.id === selectedId;

                return (
                  <button
                    key={candidate.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(candidate.id);
                      setNotice("");
                      setError("");
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
                      active
                        ? "border-[#A85F46] bg-[#F2E8DC] dark:border-[#D97B5E] dark:bg-[#2C2824]"
                        : "border-[#E3DAD3] bg-[#F9F5F0] hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                    }`}
                  >
                    <span className="flex h-12 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#A85F46] text-white">
                      <UserIcon />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-bold">{candidate.name}</span>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${candidate.type === "Kerja" ? "bg-[#A85F46] text-white" : "bg-[#78845B] text-white"}`}>
                          {candidate.type}
                        </span>
                      </span>
                      <span className="mt-1 block truncate text-xs text-[#635D59] dark:text-[#B1AAA4]">
                        {candidate.position}
                      </span>
                      <span className="mt-1 block text-xs text-[#635D59] dark:text-[#B1AAA4]">
                        {candidate.number} • {statusLabels[candidate.status] ?? candidate.status}
                      </span>
                    </span>
                  </button>
                );
              })}

              {!loading && filteredCandidates.length === 0 && (
                <p className="rounded-lg bg-[#F2E8DC] p-4 text-sm text-[#635D59] dark:bg-[#2C2824] dark:text-[#B1AAA4]">
                  Belum ada pendaftar yang lolos verifikasi pada kategori ini.
                </p>
              )}
            </div>
          </aside>

          <section className="flex flex-col gap-7 rounded-xl border border-[#E3DAD3] bg-white p-5 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] sm:p-7 lg:col-span-7">
            {!selectedCandidate ? (
              <div className="py-12 text-center">
                <h2 className="text-xl font-bold">Belum Ada Kandidat</h2>
                <p className="mt-2 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                  Kandidat akan muncul setelah pendaftar dinyatakan diterima pada halaman verifikasi.
                </p>
                <Link href="/admin/verifikasi" className="mt-5 inline-block rounded-lg bg-[#A85F46] px-5 py-3 text-sm font-bold text-white">
                  Buka Verifikasi Berkas
                </Link>
              </div>
            ) : (
              <>
                <div className="flex flex-col justify-between gap-3 border-b border-[#E3DAD3] pb-5 dark:border-[#3D3833] sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-xl font-bold">{selectedCandidate.name}</h2>
                    <p className="mt-1 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                      {selectedCandidate.email} • {selectedCandidate.number}
                    </p>
                    <p className="mt-1 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                      {selectedCandidate.type} • {selectedCandidate.position}
                    </p>
                  </div>
                  <span className={`w-fit rounded-full px-3 py-1.5 text-xs font-bold ${statusStyle(selectedCandidate.status)}`}>
                    {statusLabels[selectedCandidate.status] ?? selectedCandidate.status}
                  </span>
                </div>

                <div className="flex flex-col gap-4">
                  <h3 className="font-bold">Jadwal Undangan Interview</h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="tgl-interview" className={labelClass}>Tanggal Interview</label>
                      <input id="tgl-interview" type="date" value={interviewDate} onChange={(e) => setInterviewDate(e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="jam-interview" className={labelClass}>Jam Interview (WIB)</label>
                      <input id="jam-interview" type="text" placeholder="Contoh: 10.00 - 11.00 WIB" value={interviewTime} onChange={(e) => setInterviewTime(e.target.value)} className={inputClass} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="lokasi-interview" className={labelClass}>Lokasi / Link Meeting</label>
                      <input id="lokasi-interview" type="text" placeholder="Masukkan alamat atau link meeting" value={interviewLocation} onChange={(e) => setInterviewLocation(e.target.value)} className={inputClass} />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 rounded-xl border border-[#E3DAD3] bg-[#F9F5F0] p-4 dark:border-[#3D3833] dark:bg-[#2C2824] sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold">Penetapan Kelulusan & Penempatan</h3>
                    <span className="rounded-full bg-[#78845B] px-2.5 py-1 text-[10px] font-bold text-white">
                      Data tersimpan di database
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="nama-pembimbing" className={labelClass}>Pembimbing / Atasan</label>
                      <input id="nama-pembimbing" type="text" placeholder="Nama pembimbing atau atasan" value={supervisor} onChange={(e) => setSupervisor(e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="durasi-program" className={labelClass}>Durasi Magang / Masa Kontrak</label>
                      <select id="durasi-program" value={duration} onChange={(e) => setDuration(e.target.value)} className={inputClass}>
                        <option value="">Pilih durasi</option>
                        <option>3 Bulan (Magang Bersertifikat)</option>
                        <option>6 Bulan (Magang Bersertifikat)</option>
                        <option>12 Bulan (Kontrak Kerja PKWT)</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="dokumen-awal" className={labelClass}>Dokumen Awal</label>
                      <select id="dokumen-awal" value={initialDocument} onChange={(e) => setInitialDocument(e.target.value)} className={inputClass}>
                        <option value="">Tidak ada dokumen awal</option>
                        <option>Kontrak Kerja (PKWT)</option>
                        <option>LOA Magang</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#E3DAD3] pt-5 dark:border-[#3D3833]">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void saveInterview()}
                    className="w-full rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-5 py-3 text-sm font-bold transition hover:bg-[#E9E1DB] disabled:opacity-50 dark:border-[#3D3833] dark:bg-[#34302C] dark:hover:bg-[#3D3833]"
                  >
                    {saving ? "Menyimpan..." : "Simpan Jadwal & Data"}
                  </button>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void saveInterview("undangan_terkirim")}
                      className="rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-4 py-3 text-sm font-bold transition hover:bg-[#E9E1DB] disabled:opacity-50 dark:border-[#3D3833] dark:bg-[#34302C] dark:hover:bg-[#3D3833]"
                    >
                      Kirim Undangan
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void saveInterview("selesai")}
                      className="rounded-lg border border-[#526C91] px-4 py-3 text-sm font-bold text-[#526C91] transition hover:bg-[#526C91]/10 disabled:opacity-50 dark:text-[#A9C4E8]"
                    >
                      Tandai Selesai Interview
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void saveInterview("ditolak")}
                      className="rounded-lg bg-[#BA1A1A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#991515] disabled:opacity-50"
                    >
                      Tolak Kandidat
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void saveInterview("lulus")}
                      className="rounded-lg bg-[#78845B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#626E49] disabled:opacity-50"
                    >
                      Lulus & Terbitkan
                    </button>
                  </div>
                  <p className="text-xs leading-5 text-[#635D59] dark:text-[#B1AAA4]">
                    Perubahan status interview tidak mengubah status verifikasi berkas. Data kelulusan saat ini tersimpan di tabel interview.
                  </p>
                </div>
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
