import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import {
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/session";

type DetailRow = RowDataPacket & {
  id: number;
  user_id: number;
  nama: string;
  nik: string;
  tanggal_lahir: string;
  jenis_kelamin: string;
  domisili: string;
  telepon: string;
  photo_path: string;
  documents: unknown;
  status: "pending" | "diterima" | "ditolak";
  created_at: Date;
  email: string;
  [key: string]: unknown;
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

  const type = request.nextUrl.searchParams.get("type");
  const id = Number(request.nextUrl.searchParams.get("id"));

  if (!["magang", "kerja"].includes(type || "") ||
      !Number.isSafeInteger(id) || id <= 0) {
    return NextResponse.json(
      { message: "Parameter pendaftar tidak valid." },
      { status: 400 },
    );
  }

  try {
    let rows: DetailRow[];

    if (type === "magang") {
      [rows] = await db.execute<DetailRow[]>(
        `SELECT
          a.id, a.user_id, a.nama, a.nik, a.tanggal_lahir,
          a.jurusan, a.asal_instansi, a.jenis_kelamin, a.semester,
          a.domisili, a.telepon, a.pembimbing, a.telepon_pembimbing,
          a.mulai_magang, a.selesai_magang, a.program_studi,
          a.photo_path, a.documents, a.status, a.created_at,
          u.email
         FROM internship_applications a
         INNER JOIN users u ON u.id = a.user_id
         WHERE a.id = ?
         LIMIT 1`,
        [id],
      );
    } else {
      [rows] = await db.execute<DetailRow[]>(
        `SELECT
          a.id, a.user_id, a.nama, a.nik, a.tanggal_lahir,
          a.posisi_dilamar, a.pendidikan, a.jenis_kelamin, a.usia,
          a.domisili, a.telepon, a.photo_path, a.documents,
          a.status, a.created_at, u.email
         FROM job_applications a
         INNER JOIN users u ON u.id = a.user_id
         WHERE a.id = ?
         LIMIT 1`,
        [id],
      );
    }

    if (!rows.length) {
      return NextResponse.json(
        { message: "Data pendaftar tidak ditemukan." },
        { status: 404 },
      );
    }

    const { photo_path, documents, ...application } = rows[0];

    let parsedDocuments: unknown = documents;

    if (typeof documents === "string") {
      try {
        parsedDocuments = JSON.parse(documents);
      } catch {
        parsedDocuments = {};
      }
    }

    const documentPaths =
      parsedDocuments && typeof parsedDocuments === "object" && !Array.isArray(parsedDocuments)
        ? parsedDocuments as Record<string, unknown>
        : {};

    const documentAvailability = Object.fromEntries(
      Object.entries(documentPaths).map(([key, value]) => [
        key,
        typeof value === "string" && value.length > 0,
      ]),
    );

    return NextResponse.json({
      application: {
        ...application,
        photo_available: Boolean(photo_path),
        documents: documentAvailability,
      },
    });
  } catch (error) {
    console.error("ADMIN APPLICATION DETAIL ERROR:", error);

    return NextResponse.json(
      { message: "Gagal mengambil detail pendaftar." },
      { status: 500 },
    );
  }
}
