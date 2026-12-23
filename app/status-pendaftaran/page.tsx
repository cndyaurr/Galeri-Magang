"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import ParticipantHeader from "@/components/participant-header";
import { describe, formatDate } from "@/lib/application-stage";

type Application = {
  id: number;
  application_type: "magang" | "kerja";
  position: string;
  status: "pending" | "diterima" | "ditolak";
  created_at: string;
  interview_status: string | null;
  interview_date: string | null;
  interview_time: string | null;
  interview_location: string | null;
};

const card = "rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const primary = "inline-block rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-bold text-white";
const muted = "text-sm leading-6 text-[var(--muted)]";

const steps = ["Berkas dikirim", "Verifikasi berkas", "Interview", "Diterima"];

export default function StatusPendaftaranPage() {
  const [application, setApplication] = useState<Application | null>(null);
  const [canApply, setCanApply] = useState(false);
  const [runningUntil, setRunningUntil] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/applications/status", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setApplication(data.application);
      setCanApply(data.canApply);
      setRunningUntil(data.runningUntil);
      setDashboard(data.dashboard);
      setError("");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Gagal mengambil status.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Muat ulang berkala supaya undangan baru muncul tanpa menekan tombol.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    const timer = window.setInterval(load, 20000);
    window.addEventListener("focus", load);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", load);
    };
  }, [load]);

  const info = application ? describe(application) : null;
  const invited = application?.status === "diterima" && application.interview_status === "undangan_terkirim";
  const link = application?.interview_location?.match(/https?:\/\/\S+/)?.[0];

  return (
    <div className="admin-theme min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <ParticipantHeader />
      <main className="mx-auto max-w-2xl space-y-5 px-4 py-8">
        <h1 className="text-2xl font-bold">Cek Status Pendaftaran</h1>

        {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {loading && <p className={muted}>Memuat status...</p>}

        {!loading && !error && !application && (
          <section className={`${card} space-y-4`}>
            <p className={muted}>Kamu belum mengirim pendaftaran.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/daftar-magang" className={primary}>Daftar Magang</Link>
              <Link href="/daftar-kerja" className={primary}>Daftar Kerja</Link>
            </div>
          </section>
        )}

        {application && info && (
          <>
            <section className={`${card} space-y-4`}>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                {application.application_type === "magang" ? "Magang" : "Kerja"} • {application.position}
              </p>
              <h2 className="text-xl font-bold">{info.title}</h2>
              <p className={muted}>{info.text}</p>

              <ol className="space-y-3 border-t border-[var(--border)] pt-4">
                {steps.map((label, index) => {
                  const done = index < info.step || info.step === 4;
                  const current = index === info.step;
                  return (
                    <li key={label} className="flex items-center gap-3 text-sm">
                      <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                        current && info.failed ? "bg-red-600 text-white"
                          : done ? "bg-[var(--secondary)] text-white"
                            : current ? "bg-[var(--primary)] text-white"
                              : "border border-[var(--border)] text-[var(--muted)]"
                      }`}>
                        {current && info.failed ? "✕" : done ? "✓" : index + 1}
                      </span>
                      <span className={current ? "font-bold" : ""}>{label}</span>
                    </li>
                  );
                })}
              </ol>
            </section>

            {invited && (
              <section className={`${card} space-y-3 !border-[var(--primary)]`}>
                <h2 className="text-lg font-bold">Undangan Interview</h2>
                <dl className="space-y-2 text-sm">
                  <div><dt className="text-[var(--muted)]">Tanggal</dt><dd className="font-semibold">{application.interview_date ? formatDate(application.interview_date) : "-"}</dd></div>
                  <div><dt className="text-[var(--muted)]">Jam</dt><dd className="font-semibold">{application.interview_time || "-"}</dd></div>
                  <div><dt className="text-[var(--muted)]">Lokasi / link</dt><dd className="break-words font-semibold">{application.interview_location || "-"}</dd></div>
                </dl>
                {link && <a href={link} target="_blank" rel="noopener noreferrer" className={primary}>Buka Link Meeting</a>}
              </section>
            )}

            {runningUntil && (
              <p className={muted}>
                Pendaftaran baru dibuka setelah masa magangmu selesai ({formatDate(runningUntil)}).
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              {canApply && (
                <>
                  <Link href="/daftar-magang" className={primary}>Daftar Magang</Link>
                  <Link href="/daftar-kerja" className={primary}>Daftar Kerja</Link>
                </>
              )}
              {dashboard && (
                <a href={dashboard.application_type === "kerja" ? "/kerja-absensi" : "/absensi"} className={primary}>
                  Masuk ke Dashboard
                </a>
              )}
              <button type="button" onClick={() => void load()} className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-bold">
                Perbarui Status
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
