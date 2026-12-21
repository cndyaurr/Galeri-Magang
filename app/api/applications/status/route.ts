import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { authenticateApplicant } from "@/lib/application-upload";

type ApplicationStatusRow = RowDataPacket & {
  id: number;
  nama: string;
  status: "pending" | "diterima" | "ditolak";
  created_at: Date;
  application_type: "magang" | "kerja";
};

export async function GET(request: NextRequest) {
  const user = await authenticateApplicant(request);

  if (!user) {
    return NextResponse.json(
      { message: "Silakan login terlebih dahulu." },
      { status: 401 },
    );
  }

  try {
    const [rows] = await db.execute<ApplicationStatusRow[]>(
      `SELECT id, nama, status, created_at, application_type
       FROM (
         SELECT id, nama, status, created_at, 'magang' AS application_type
         FROM internship_applications
         WHERE user_id = ?

         UNION ALL

         SELECT id, nama, status, created_at, 'kerja' AS application_type
         FROM job_applications
         WHERE user_id = ?
       ) AS applications
       ORDER BY created_at DESC, id DESC
       LIMIT 1`,
      [user.userId, user.userId],
    );

    return NextResponse.json({
      application: rows[0] ?? null,
    });
  } catch (error) {
    console.error("APPLICATION STATUS ERROR:", error);

    return NextResponse.json(
      { message: "Gagal mengambil status pendaftaran." },
      { status: 500 },
    );
  }
}
