import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";

export type ParticipantApplication = {
  id: number;
  nama: string;
  application_type: "magang" | "kerja";
  position: string;
  status: "pending" | "diterima" | "ditolak";
  created_at: Date;
  interview_status: string | null;
  interview_date: string | null;
  interview_time: string | null;
  interview_location: string | null;
  supervisor: string | null;
  duration: string | null;
  document_unlocked: number;
  end_date: string | null;
};

export function todayInJakarta() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
}

export function isAccepted(application: ParticipantApplication) {
  return application.status === "diterima" && application.interview_status === "lulus";
}

// Masih diproses: belum ditolak dan belum ada keputusan lulus.
function isInProcess(application: ParticipantApplication) {
  if (application.status === "pending") return true;
  return (
    application.status === "diterima" &&
    !["lulus", "ditolak"].includes(application.interview_status ?? "")
  );
}

export async function getParticipantState(userId: number) {
  const [rows] = await db.execute<(ParticipantApplication & RowDataPacket)[]>(
    `SELECT a.*, i.status AS interview_status,
            DATE_FORMAT(i.interview_date, '%Y-%m-%d') AS interview_date,
            i.interview_time, i.interview_location, i.supervisor, i.duration,
            d.unlocked_at IS NOT NULL AS document_unlocked
     FROM (
       SELECT id, nama, 'magang' AS application_type, program_studi AS position, status, created_at,
              DATE_FORMAT(selesai_magang, '%Y-%m-%d') AS end_date
       FROM internship_applications WHERE user_id = ?
       UNION ALL
       SELECT id, nama, 'kerja', posisi_dilamar, status, created_at, NULL
       FROM job_applications WHERE user_id = ?
     ) AS a
     LEFT JOIN interviews i ON i.application_type = a.application_type AND i.application_id = a.id
     LEFT JOIN final_documents d ON d.application_type = a.application_type AND d.application_id = a.id
     ORDER BY a.created_at DESC, a.id DESC`,
    [userId, userId],
  );

  // Boleh daftar lagi jika tidak ada yang diproses dan tidak ada magang yang masih berjalan.
  // Pelamar kerja yang sudah diputuskan (lulus/ditolak) boleh langsung daftar lagi.
  const today = todayInJakarta();
  const processing = rows.some(isInProcess);
  const runningInternship =
    rows.find(
      (row) =>
        row.application_type === "magang" &&
        isAccepted(row) &&
        (row.end_date ?? "") >= today,
    ) ?? null;

  return {
    latest: rows[0] ?? null,
    // Pendaftaran yang membuka dashboard, tetap ada walau peserta mendaftar lagi.
    accepted: runningInternship ?? rows.find(isAccepted) ?? null,
    processing,
    runningInternship,
    canApply: !processing && !runningInternship,
  };
}

export function dashboardFor(type: "magang" | "kerja") {
  return type === "kerja" ? "/kerja-absensi" : "/absensi";
}
