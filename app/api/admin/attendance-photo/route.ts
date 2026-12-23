import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { db } from "@/lib/db";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

export async function GET(request: NextRequest) {
  const session = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);

  if (!session) return NextResponse.json({ message: "Silakan login." }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ message: "Khusus admin." }, { status: 403 });

  const id = Number(request.nextUrl.searchParams.get("id"));
  if (!Number.isSafeInteger(id) || id <= 0) {
    return NextResponse.json({ message: "Permintaan tidak valid." }, { status: 400 });
  }

  try {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT photo_path FROM attendances WHERE id = ? LIMIT 1",
      [id],
    );
    const stored: string = rows[0]?.photo_path ?? "";
    const name = path.basename(stored);

    // Foto lama masih ada di public/uploads, foto baru di storage/private.
    const directory = stored.startsWith("storage/private/attendances/")
      ? path.join(process.cwd(), "storage", "private", "attendances")
      : stored.startsWith("/uploads/attendances/")
        ? path.join(process.cwd(), "public", "uploads", "attendances")
        : null;

    if (!directory || !name) {
      return NextResponse.json({ message: "Foto tidak ditemukan." }, { status: 404 });
    }

    const file = await readFile(path.join(directory, name));

    return new NextResponse(new Uint8Array(file), {
      headers: {
        "Content-Type": name.endsWith(".png") ? "image/png" : "image/jpeg",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("ADMIN ATTENDANCE PHOTO ERROR:", error);
    return NextResponse.json({ message: "Foto tidak ditemukan." }, { status: 404 });
  }
}
