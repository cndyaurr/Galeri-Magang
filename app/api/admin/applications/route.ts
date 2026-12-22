import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import {
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/session";

type AdminApplicationRow = RowDataPacket & {
  id: number;
  nama: string;
  email: string;
  application_type: "magang" | "kerja";
  position: string;
  institution: string;
  status: "pending" | "diterima" | "ditolak";
  created_at: Date;
};

export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    return NextResponse.json(
      { message: "Silakan login terlebih dahulu." },
      { status: 401 },
    );
  }

  if (session.role !== "admin") {
    return NextResponse.json(
      { message: "Khusus admin." },
      { status: 403 },
    );
  }

  try {
    const [rows] = await db.execute<AdminApplicationRow[]>(
      `SELECT *
       FROM (
         SELECT
           a.id,
           a.nama,
           u.email,
           'magang' AS application_type,
           a.jurusan AS position,
           a.asal_instansi AS institution,
           a.status,
           a.created_at
         FROM internship_applications a
         INNER JOIN users u ON u.id = a.user_id

         UNION ALL

         SELECT
           a.id,
           a.nama,
           u.email,
           'kerja' AS application_type,
           a.posisi_dilamar AS position,
           a.pendidikan AS institution,
           a.status,
           a.created_at
         FROM job_applications a
         INNER JOIN users u ON u.id = a.user_id
       ) AS applications
       ORDER BY created_at DESC, id DESC
       LIMIT 100`,
    );

    return NextResponse.json({
      applications: rows,
      total: rows.length,
    });
  } catch (error) {
    console.error("ADMIN APPLICATIONS ERROR:", error);

    return NextResponse.json(
      { message: "Gagal mengambil data pendaftar." },
      { status: 500 },
    );
  }
}
