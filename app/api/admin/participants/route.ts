import { NextRequest, NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

async function denyNonAdmin(request: NextRequest) {
  const session = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);

  if (!session) return NextResponse.json({ message: "Silakan login." }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ message: "Khusus admin." }, { status: 403 });
  return null;
}

// Peserta aktif = berkas diterima DAN lulus interview atau sudah pernah absen.
const PARTICIPANTS = `
  SELECT p.*, i.status AS interview_status, i.supervisor, i.duration,
         d.unlocked_at
  FROM (
    SELECT id, user_id, 'magang' AS type, nama AS name, jurusan AS role,
           DATE_FORMAT(selesai_magang, '%Y-%m-%d') AS end_date
    FROM internship_applications WHERE status = 'diterima'
    UNION ALL
    SELECT id, user_id, 'kerja', nama, posisi_dilamar, NULL
    FROM job_applications WHERE status = 'diterima'
  ) AS p
  LEFT JOIN interviews i ON i.application_type = p.type AND i.application_id = p.id
  LEFT JOIN final_documents d ON d.application_type = p.type AND d.application_id = p.id
`;

export async function GET(request: NextRequest) {
  const denied = await denyNonAdmin(request);
  if (denied) return denied;

  try {
    const [participants] = await db.execute<RowDataPacket[]>(
      `${PARTICIPANTS}
       WHERE i.status = 'lulus' OR EXISTS (
         SELECT 1 FROM attendances a
         WHERE a.application_type = p.type AND a.application_id = p.id
       )
       ORDER BY p.name`,
    );
    const [attendances] = await db.execute<RowDataPacket[]>(
      `SELECT id, application_type AS type, application_id, attendance_type,
              attendance_at, location, note, status,
              photo_path IS NOT NULL AS has_photo
       FROM attendances
       ORDER BY attendance_at DESC, id DESC
       LIMIT 1000`,
    );

    return NextResponse.json({ participants, attendances });
  } catch (error) {
    console.error("ADMIN PARTICIPANTS ERROR:", error);
    return NextResponse.json({ message: "Gagal mengambil data peserta." }, { status: 500 });
  }
}

// Membuka akses dokumen akhir.
export async function POST(request: NextRequest) {
  const denied = await denyNonAdmin(request);
  if (denied) return denied;

  const body = await request.json().catch(() => null);
  const { type, id, signatureComplete } = body ?? {};

  if (!["magang", "kerja"].includes(type) || !Number.isSafeInteger(id) || id <= 0) {
    return NextResponse.json({ message: "Data tidak valid." }, { status: 400 });
  }

  if (signatureComplete !== true) {
    return NextResponse.json({ message: "TTD pimpinan belum dikonfirmasi." }, { status: 400 });
  }

  try {
    const [rows] = await db.execute<RowDataPacket[]>(
      `${PARTICIPANTS} WHERE p.type = ? AND p.id = ?`,
      [type, id],
    );
    const participant = rows[0];

    if (!participant || participant.interview_status !== "lulus") {
      return NextResponse.json({ message: "Peserta belum dinyatakan lulus." }, { status: 409 });
    }

    const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
    if (participant.end_date && participant.end_date > today) {
      return NextResponse.json({ message: "Masa magang belum selesai." }, { status: 409 });
    }

    await db.execute<ResultSetHeader>(
      "INSERT IGNORE INTO final_documents (application_type, application_id) VALUES (?, ?)",
      [type, id],
    );

    return NextResponse.json({ message: "Akses dokumen akhir sudah dibuka." });
  } catch (error) {
    console.error("ADMIN FINAL DOCUMENT ERROR:", error);
    return NextResponse.json({ message: "Gagal menyimpan konfirmasi." }, { status: 500 });
  }
}
