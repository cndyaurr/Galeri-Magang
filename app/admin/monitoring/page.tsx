"use client";

import { useCallback, useEffect, useState } from "react";
import AdminHeader from "@/components/admin/admin-header";

type Type = "magang" | "kerja";

type Participant = {
  id: number;
  type: Type;
  name: string;
  role: string;
  end_date: string | null;
  interview_status: string | null;
  supervisor: string | null;
  duration: string | null;
  unlocked_at: string | null;
};

type Attendance = {
  id: number;
  type: Type;
  application_id: number;
  attendance_type: "check_in" | "check_out" | "izin_sakit";
  attendance_at: string;
  location: string;
  note: string | null;
  has_photo: number;
};

const attendanceLabels = {
  check_in: "Masuk",
  check_out: "Pulang",
  izin_sakit: "Izin / Sakit",
};

const card = "rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5";
const muted = "text-sm text-[var(--muted)]";

function dayOf(value: string | Date) {
  return new Date(value).toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
}

function formatDateTime(value: string) {
  return `${new Date(value).toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    dateStyle: "medium",
    timeStyle: "short",
  })} WIB`;
}

export default function AdminMonitoringPage() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [filter, setFilter] = useState<"semua" | Type>("semua");
  const [selectedKey, setSelectedKey] = useState("");
  const [signed, setSigned] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [today, setToday] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/participants", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setParticipants(data.participants);
      setAttendances(data.attendances);
      setToday(dayOf(new Date()));
      setError("");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Gagal mengambil data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const visible = participants.filter((p) => filter === "semua" || p.type === filter);
  const selected = visible.find((p) => `${p.type}:${p.id}` === selectedKey) ?? visible[0];
  const historyOf = (p: Participant) =>
    attendances.filter((a) => a.type === p.type && a.application_id === p.id);
  const history = selected ? historyOf(selected) : [];

  const blocker = !selected
    ? ""
    : selected.interview_status !== "lulus"
      ? "Peserta belum dinyatakan lulus interview."
      : selected.end_date && selected.end_date > today
        ? `Masa magang belum selesai (berakhir ${selected.end_date}).`
        : "";

  async function unlock() {
    if (!selected || !window.confirm(`Buka dokumen akhir untuk ${selected.name}?`)) return;
    setSaving(true);
    setNotice("");
    try {
      const response = await fetch("/api/admin/participants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: selected.type, id: selected.id, signatureComplete: signed }),
      });
      const data = await response.json();
      setNotice(data.message);
      if (response.ok) await load();
    } catch {
      setNotice("Gagal menyimpan konfirmasi.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="admin-theme min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <AdminHeader />

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Monitoring Absensi & Dokumen Akhir</h1>
            <p className={`mt-2 ${muted}`}>
              {participants.length} peserta aktif •{" "}
              {participants.filter((p) => historyOf(p).some((a) => dayOf(a.attendance_at) === today)).length} sudah
              absen hari ini
            </p>
          </div>
          <button type="button" onClick={() => void load()} className="w-fit rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm font-semibold">
            ↻ Perbarui Data
          </button>
        </div>

        {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">{error}</p>}

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <aside className={`${card} space-y-3 lg:col-span-5`}>
            <div className="flex gap-2">
              {(["semua", "magang", "kerja"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => { setFilter(item); setSigned(false); setNotice(""); }}
                  className={`rounded-lg px-3 py-2 text-xs font-bold capitalize ${
                    filter === item ? "bg-[var(--primary)] text-white" : "border border-[var(--border)] text-[var(--muted)]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {loading && <p className={muted}>Memuat peserta...</p>}
            {!loading && !error && visible.length === 0 && (
              <p className={muted}>Belum ada peserta yang lulus interview atau absen.</p>
            )}

            {visible.map((p) => {
              const last = historyOf(p)[0];
              return (
                <button
                  key={`${p.type}:${p.id}`}
                  type="button"
                  onClick={() => { setSelectedKey(`${p.type}:${p.id}`); setSigned(false); setNotice(""); }}
                  className={`w-full rounded-xl border p-4 text-left ${
                    selected === p ? "border-[var(--primary)] bg-[var(--surface-low)]" : "border-[var(--border)]"
                  }`}
                >
                  <p className="font-bold">{p.name}</p>
                  <p className="mt-1 text-xs capitalize text-[var(--muted)]">{p.type} • {p.role}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {last ? `${attendanceLabels[last.attendance_type]}, ${formatDateTime(last.attendance_at)}` : "Belum pernah absen"}
                  </p>
                </button>
              );
            })}
          </aside>

          {selected && (
            <div className="space-y-6 lg:col-span-7">
              <section className={`${card} space-y-3`}>
                <h2 className="text-xl font-bold">Riwayat Absensi: {selected.name}</h2>
                <p className={muted}>
                  Pembimbing: {selected.supervisor || "-"} • Durasi: {selected.duration || "-"}
                </p>
                {history.length === 0 && <p className={muted}>Belum ada catatan absensi.</p>}
                <ul className="max-h-[420px] space-y-2 overflow-y-auto">
                  {history.map((a) => (
                    <li key={a.id} className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border)] p-3">
                      <div className="min-w-0 break-words">
                        <p className="text-sm font-semibold">{attendanceLabels[a.attendance_type]} • {formatDateTime(a.attendance_at)}</p>
                        <p className="mt-1 text-xs text-[var(--muted)]">{a.location}</p>
                        {a.note && <p className="mt-1 text-xs text-[var(--muted)]">Catatan: {a.note}</p>}
                      </div>
                      {a.has_photo ? (
                        <a href={`/api/admin/attendance-photo?id=${a.id}`} target="_blank" rel="noopener noreferrer" className="shrink-0 text-sm font-semibold text-[var(--primary)]">
                          Lihat Foto ↗
                        </a>
                      ) : (
                        <span className="shrink-0 text-xs text-[var(--muted)]">Tanpa foto</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              <section className={`${card} space-y-4`}>
                <h2 className="text-xl font-bold">Dokumen Akhir ({selected.type === "magang" ? "Sertifikat" : "Paklaring"})</h2>
                {selected.unlocked_at ? (
                  <p className="text-sm font-semibold text-[var(--secondary)]">Akses dibuka {formatDateTime(selected.unlocked_at)}.</p>
                ) : (
                  <>
                    {blocker && <p className={muted}>{blocker}</p>}
                    <label className="flex items-start gap-3 text-sm">
                      <input type="checkbox" checked={signed} disabled={Boolean(blocker)} onChange={(e) => setSigned(e.target.checked)} className="mt-1" />
                      TTD pimpinan, stempel, dan nomor surat resmi sudah dibubuhkan
                      {selected.type === "kerja" ? ", serta masa kontrak sudah selesai" : ""}
                    </label>
                    <button type="button" onClick={unlock} disabled={Boolean(blocker) || !signed || saving} className="rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-bold text-white disabled:opacity-40">
                      {saving ? "Menyimpan..." : "Konfirmasi & Buka Akses"}
                    </button>
                  </>
                )}
                {notice && <p role="status" className={muted}>{notice}</p>}
              </section>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
