import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";
import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { db } from "@/lib/db";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

type FileRow = RowDataPacket & {
  photo_path: string | null;
  documents: unknown;
};

const allowedDocuments: Record<string, string[]> = {
  magang: ["cv", "ktp", "kk", "ijazah", "surat", "proposal"],
  kerja: ["cv", "ktp", "kk", "ijazah"],
};

export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    return NextResponse.json({ message: "Silakan login." }, { status: 401 });
  }

  // Admin boleh membuka semua berkas, peserta hanya berkas miliknya sendiri.
  const isAdmin = session.role === "admin" ? 1 : 0;
  const userId = Number(session.sub);

  const params = request.nextUrl.searchParams;
  const type = params.get("type") || "";
  const id = Number(params.get("id"));
  const field = params.get("field") || "";

  if (
    !["magang", "kerja"].includes(type) ||
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    (field !== "photo" && !allowedDocuments[type].includes(field))
  ) {
    return NextResponse.json({ message: "Permintaan tidak valid." }, { status: 400 });
  }

  try {
    let rows: FileRow[];

    if (type === "magang") {
      [rows] = await db.execute<FileRow[]>(
        `SELECT photo_path, documents
         FROM internship_applications
         WHERE id = ? AND (? = 1 OR user_id = ?) LIMIT 1`,
        [id, isAdmin, userId],
      );
    } else {
      [rows] = await db.execute<FileRow[]>(
        `SELECT photo_path, documents
         FROM job_applications
         WHERE id = ? AND (? = 1 OR user_id = ?) LIMIT 1`,
        [id, isAdmin, userId],
      );
    }

    if (!rows.length) {
      return NextResponse.json({ message: "Data tidak ditemukan." }, { status: 404 });
    }

    let relativePath: unknown;

    if (field === "photo") {
      relativePath = rows[0].photo_path;
    } else {
      let documents: unknown = rows[0].documents;

      if (typeof documents === "string") {
        try {
          documents = JSON.parse(documents);
        } catch {
          documents = {};
        }
      }

      if (documents && typeof documents === "object" && !Array.isArray(documents)) {
        relativePath = (documents as Record<string, unknown>)[field];
      }
    }

    if (typeof relativePath !== "string" || !relativePath.startsWith("storage/private/")) {
      return NextResponse.json({ message: "File tidak ditemukan." }, { status: 404 });
    }

    const privateRoot = await realpath(path.join(process.cwd(), "storage", "private"));
    const absolutePath = await realpath(path.join(process.cwd(), "storage", "private", relativePath.slice("storage/private/".length)));

    if (!absolutePath.startsWith(privateRoot + path.sep)) {
      return NextResponse.json({ message: "File tidak ditemukan." }, { status: 404 });
    }

    const extension = path.extname(absolutePath).toLowerCase();
    const mimeTypes: Record<string, string> = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".pdf": "application/pdf",
    };

    const contentType = mimeTypes[extension];

    if (!contentType) {
      return NextResponse.json({ message: "Format file tidak didukung." }, { status: 415 });
    }

    const file = await readFile(absolutePath);

    return new NextResponse(new Uint8Array(file), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `inline; filename="${field}${extension}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("APPLICATION FILE ERROR:", error);
    return NextResponse.json({ message: "Gagal membuka file." }, { status: 404 });
  }
}
