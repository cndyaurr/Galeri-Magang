"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { describe, formatDate, type StageInput } from "@/lib/application-stage";

type Application = StageInput & {
  id: number;
  application_type: "magang" | "kerja";
  position: string;
  interview_date: string | null;
  interview_time: string | null;
};

const stageLabels = ["Berkas dikirim", "Verifikasi berkas", "Interview", "Diterima"];

// onlyNew: di dashboard peserta aktif, tampilkan hanya pendaftaran baru yang berbeda.
// fallback: isi yang tampil jika peserta belum pernah mendaftar (dipakai di Beranda).
export default function ApplicationStatusCard({
  onlyNew = false,
  fallback = null,
}: {
  onlyNew?: boolean;
  fallback?: ReactNode;
}) {
  // undefined = masih memuat, supaya "belum mendaftar" tidak sempat muncul.
  const [application, setApplication] = useState<Application | null | undefined>(undefined);

  useEffect(() => {
    function load() {
      fetch("/api/applications/status", { cache: "no-store" })
        .then((response) => (response.ok ? response.json() : null))
        .then((data) => {
          if (!data) return;
          const latest: Application | null = data.application;
          const same =
            latest &&
            data.dashboard?.id === latest.id &&
            data.dashboard?.application_type === latest.application_type;
          setApplication(onlyNew && same ? null : latest);
        })
        .catch(() => undefined);
    }

    load();
    window.addEventListener("focus", load);
    return () => window.removeEventListener("focus", load);
  }, [onlyNew]);

  if (application === undefined) return null;
  if (!application) return fallback;

  const info = describe(application);
  const stage = stageLabels[Math.min(info.step, stageLabels.length - 1)];
  const invited =
    application.status === "diterima" && application.interview_status === "undangan_terkirim";

  return (
    <section
      aria-label="Status pendaftaranmu"
      className={`admin-theme relative z-10 text-[var(--foreground)] ${onlyNew ? "mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8" : ""}`}
    >
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--primary)] bg-[var(--card)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
            Kamu sudah mendaftar {application.application_type === "magang" ? "magang" : "kerja"}
          </p>
          <h2 className="break-words text-lg font-bold">Posisi: {application.position}</h2>
          <p className="text-sm font-semibold">
            Tahap: {stage} • {info.title}
          </p>
          {invited && application.interview_date && (
            <p className="text-sm text-[var(--muted)]">
              Jadwal: {formatDate(application.interview_date)}, {application.interview_time}
            </p>
          )}
        </div>
        <Link href="/status-pendaftaran" className="shrink-0 rounded-xl bg-[var(--primary)] px-5 py-3 text-center text-sm font-bold text-white">
          Lihat Detail
        </Link>
      </div>
    </section>
  );
}
