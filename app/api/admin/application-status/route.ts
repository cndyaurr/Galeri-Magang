import { NextRequest, NextResponse } from "next/server";
import type { ResultSetHeader } from "mysql2";
import { db } from "@/lib/db";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

export async function POST(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    return NextResponse.json({ message: "Silakan login." }, { status: 401 });
  }

  if (session.role !== "admin") {
    return NextResponse.json({ message: "Khusus admin." }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { type, id, status } = body;

    if (
      !["magang", "kerja"].includes(type) ||
      !Number.isSafeInteger(id) ||
      id <= 0 ||
      !["pending", "diterima", "ditolak"].includes(status)
    ) {
      return NextResponse.json(
        { message: "Data perubahan status tidak valid." },
        { status: 400 },
      );
    }

    const table =
      type === "magang" ? "internship_applications" : "job_applications";

    const [result] = await db.execute<ResultSetHeader>(
      `UPDATE ${table} SET status = ? WHERE id = ?`,
      [status, id],
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { message: "Pendaftar tidak ditemukan atau status tidak berubah." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      message: "Status pendaftaran berhasil diperbarui.",
      status,
    });
  } catch (error) {
    console.error("ADMIN APPLICATION STATUS ERROR:", error);

    return NextResponse.json(
      { message: "Gagal memperbarui status pendaftaran." },
      { status: 500 },
    );
  }
}
