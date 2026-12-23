import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket, ResultSetHeader } from "mysql2";
import { db } from "@/lib/db";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

type InterviewRow = RowDataPacket & {
  id: number;
  application_id: number;
  application_type: "magang" | "kerja";
  name: string;
  email: string;
  position: string;
  institution: string;
  application_status: string;
  interview_status: string;
  interview_date: string | null;
  interview_time: string | null;
  interview_location: string | null;
  supervisor: string | null;
  duration: string | null;
  initial_document: string | null;
};

const allowedStatuses = [
  "belum_dijadwalkan",
  "undangan_terkirim",
  "selesai",
  "lulus",
  "ditolak",
] as const;

async function requireAdmin(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    return {
      error: NextResponse.json(
        { message: "Silakan login terlebih dahulu." },
        { status: 401 },
      ),
    };
  }

  if (session.role !== "admin") {
    return {
      error: NextResponse.json(
        { message: "Khusus admin." },
        { status: 403 },
      ),
    };
  }

  return { session };
}

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;

  try {
    const [rows] = await db.execute<InterviewRow[]>(
      `SELECT *
       FROM (
         SELECT
           a.id AS application_id,
           'magang' AS application_type,
           a.nama AS name,
           u.email,
           a.jurusan AS position,
           a.asal_instansi AS institution,
           a.status AS application_status,
           COALESCE(i.status, 'belum_dijadwalkan') AS interview_status,
           DATE_FORMAT(i.interview_date, '%Y-%m-%d') AS interview_date,
           i.interview_time,
           i.interview_location,
           i.supervisor,
           i.duration,
           i.initial_document
         FROM internship_applications a
         INNER JOIN users u ON u.id = a.user_id
         LEFT JOIN interviews i
           ON i.application_type = 'magang'
           AND i.application_id = a.id
         WHERE a.status = 'diterima'

         UNION ALL

         SELECT
           a.id AS application_id,
           'kerja' AS application_type,
           a.nama AS name,
           u.email,
           a.posisi_dilamar AS position,
           a.pendidikan AS institution,
           a.status AS application_status,
           COALESCE(i.status, 'belum_dijadwalkan') AS interview_status,
           DATE_FORMAT(i.interview_date, '%Y-%m-%d') AS interview_date,
           i.interview_time,
           i.interview_location,
           i.supervisor,
           i.duration,
           i.initial_document
         FROM job_applications a
         INNER JOIN users u ON u.id = a.user_id
         LEFT JOIN interviews i
           ON i.application_type = 'kerja'
           AND i.application_id = a.id
         WHERE a.status = 'diterima'
       ) AS candidates
       ORDER BY application_id DESC`,
    );

    const candidates = rows.map((row) => ({
      ...row,
      id: `${row.application_type}:${row.application_id}`,
      type: row.application_type === "magang" ? "Magang" : "Kerja",
      status: row.interview_status,
      number: `#${row.application_type === "magang" ? "RM" : "RK"}-${row.application_id}`,
    }));

    return NextResponse.json({
      candidates,
      total: candidates.length,
      summary: {
        ready: candidates.filter(
          (item) => item.interview_status === "belum_dijadwalkan",
        ).length,
        invited: candidates.filter(
          (item) => item.interview_status === "undangan_terkirim",
        ).length,
        completed: candidates.filter(
          (item) => item.interview_status === "selesai",
        ).length,
        passed: candidates.filter(
          (item) => item.interview_status === "lulus",
        ).length,
        rejected: candidates.filter(
          (item) => item.interview_status === "ditolak",
        ).length,
      },
    });
  } catch (error) {
    console.error("ADMIN INTERVIEWS GET ERROR:", error);

    return NextResponse.json(
      { message: "Gagal mengambil data interview." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;

  try {
    const body = await request.json();

    const {
      type,
      id,
      interview_date,
      interview_time,
      interview_location,
      supervisor,
      duration,
      initial_document,
      status,
    } = body;

    if (
      !["magang", "kerja"].includes(type) ||
      !Number.isSafeInteger(id) ||
      id <= 0 ||
      (status !== undefined &&
        !allowedStatuses.includes(status))
    ) {
      return NextResponse.json(
        { message: "Data interview tidak valid." },
        { status: 400 },
      );
    }

    const table =
      type === "magang"
        ? "internship_applications"
        : "job_applications";

    const [applications] = await db.execute<RowDataPacket[]>(
      `SELECT id FROM ${table} WHERE id = ? AND status = 'diterima' LIMIT 1`,
      [id],
    );

    if (applications.length === 0) {
      return NextResponse.json(
        { message: "Pendaftar tidak ditemukan atau belum lolos verifikasi." },
        { status: 404 },
      );
    }

    const validDate =
      interview_date === null ||
      interview_date === undefined ||
      (typeof interview_date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(interview_date));

    const validText = (value: unknown, max: number) =>
      value === null ||
      value === undefined ||
      (typeof value === "string" && value.length <= max);

    if (
      !validDate ||
      !validText(interview_time, 50) ||
      !validText(interview_location, 5000) ||
      !validText(supervisor, 150) ||
      !validText(duration, 150) ||
      !validText(initial_document, 150)
    ) {
      return NextResponse.json(
        { message: "Format atau panjang data jadwal tidak valid." },
        { status: 400 },
      );
    }

    const nextStatus = status ?? "belum_dijadwalkan";

    if (
      nextStatus === "undangan_terkirim" &&
      (!interview_date || !interview_time || !interview_location)
    ) {
      return NextResponse.json(
        { message: "Lengkapi tanggal, jam, dan lokasi sebelum mengirim undangan." },
        { status: 400 },
      );
    }

    await db.execute<ResultSetHeader>(
      `INSERT INTO interviews (
        application_type,
        application_id,
        interview_date,
        interview_time,
        interview_location,
        supervisor,
        duration,
        initial_document,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        interview_date = VALUES(interview_date),
        interview_time = VALUES(interview_time),
        interview_location = VALUES(interview_location),
        supervisor = VALUES(supervisor),
        duration = VALUES(duration),
        initial_document = VALUES(initial_document),
        status = VALUES(status)`,
      [
        type,
        id,
        interview_date || null,
        interview_time || null,
        interview_location || null,
        supervisor || null,
        duration || null,
        initial_document || null,
        nextStatus,
      ],
    );

    return NextResponse.json({
      message:
        nextStatus === "undangan_terkirim"
          ? "Tersimpan. Undangan tampil di halaman Cek Status peserta."
          : "Data interview berhasil disimpan.",
      status: nextStatus,
    });
  } catch (error) {
    console.error("ADMIN INTERVIEWS POST ERROR:", error);

    return NextResponse.json(
      { message: "Gagal menyimpan data interview." },
      { status: 500 },
    );
  }
}
