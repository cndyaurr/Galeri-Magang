import { NextRequest, NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { mkdir, writeFile, unlink } from "fs/promises";
import { basename, join } from "path";
import { randomUUID } from "crypto";
import { db } from "@/lib/db";
import {
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/session";
import { todayInJakarta } from "@/lib/participant";


type ApplicationType = "magang" | "kerja";

async function getApplication(userId: number, type: ApplicationType) {
  const table =
    type === "magang" ? "internship_applications" : "job_applications";

  const [rows] = await db.execute<RowDataPacket[]>(
    `SELECT id, nama, ${
      type === "magang"
        ? "jurusan AS detail, DATE_FORMAT(selesai_magang, '%Y-%m-%d') AS end_date"
        : "posisi_dilamar AS detail"
    }
     FROM ${table}
     WHERE user_id = ? AND status = 'diterima'
       AND id IN (
         SELECT application_id FROM interviews
         WHERE application_type = ? AND status = 'lulus'
       )
     ORDER BY created_at DESC
     LIMIT 1`,
    [userId, type],
  );

  return rows[0] ?? null;
}

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    const user = await verifySessionToken(token);

    if (!user) {
      return NextResponse.json({ message: "Belum login." }, { status: 401 });
    }

    const userId = Number(user.sub);
    const type = request.nextUrl.searchParams.get("type");

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return NextResponse.json({ message: "Sesi pengguna tidak valid." }, { status: 401 });
    }

    if (type !== "magang" && type !== "kerja") {
      return NextResponse.json({ message: "Jenis peserta tidak valid." }, { status: 400 });
    }

    const application = await getApplication(userId, type);

    if (!application) {
      return NextResponse.json(
        { message: "Absensi baru terbuka setelah kamu dinyatakan lulus." },
        { status: 404 },
      );
    }

    const [history] = await db.execute<RowDataPacket[]>(
      `SELECT id, attendance_type, attendance_at, location, note, photo_path, status
       FROM attendances
       WHERE user_id = ? AND application_type = ? AND application_id = ?
       ORDER BY attendance_at DESC`,
      [userId, type, application.id],
    );

    return NextResponse.json({
      profile: {
        name: application.nama,
        detail: application.detail,
        applicationId: application.id,
      },
      history,
    });
  } catch (error) {
    console.error("GET attendance error:", error);
    return NextResponse.json(
      { message: "Gagal mengambil data absensi." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  let savedPhotoPath: string | null = null;

  try {
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    const user = await verifySessionToken(token);

    if (!user) {
      return NextResponse.json({ message: "Belum login." }, { status: 401 });
    }

    const userId = Number(user.sub);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return NextResponse.json({ message: "Sesi pengguna tidak valid." }, { status: 401 });
    }

    const form = await request.formData();
    const type = form.get("type");
    const selectedType = form.get("attendanceType");
    const location = form.get("location");
    const note = form.get("note");
    const photo = form.get("photo");

    if (type !== "magang" && type !== "kerja") {
      return NextResponse.json({ message: "Jenis peserta tidak valid." }, { status: 400 });
    }

    const attendanceMap: Record<string, string> = {
      "Absen Masuk (Check-In)": "check_in",
      "Absen Pulang (Check-Out)": "check_out",
      "Izin / Sakit": "izin_sakit",
    };

    const attendanceType =
      typeof selectedType === "string"
        ? attendanceMap[selectedType]
        : undefined;

    if (!attendanceType) {
      return NextResponse.json({ message: "Jenis absensi tidak valid." }, { status: 400 });
    }

    if (typeof location !== "string" || !location.trim() || location.length > 255) {
      return NextResponse.json({ message: "Lokasi absensi tidak valid." }, { status: 400 });
    }

    if (photo !== null && !(photo instanceof File)) {
      return NextResponse.json({ message: "Format foto tidak valid." }, { status: 400 });
    }

    if (attendanceType !== "izin_sakit" && !(photo instanceof File)) {
      return NextResponse.json(
        { message: "Foto bukti kehadiran wajib diunggah." },
        { status: 400 },
      );
    }

    if (photo instanceof File) {
      if (!["image/jpeg", "image/png"].includes(photo.type)) {
        return NextResponse.json(
          { message: "Foto harus berformat JPG atau PNG." },
          { status: 400 },
        );
      }

      if (photo.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { message: "Ukuran foto maksimal 5 MB." },
          { status: 400 },
        );
      }
    }

    const application = await getApplication(userId, type);

    if (!application) {
      return NextResponse.json(
        { message: "Absensi baru terbuka setelah kamu dinyatakan lulus." },
        { status: 404 },
      );
    }

    if (application.end_date && application.end_date < todayInJakarta()) {
      return NextResponse.json({ message: "Periode magangmu sudah selesai." }, { status: 409 });
    }

    const [today] = await db.execute<RowDataPacket[]>(
      `SELECT attendance_type FROM attendances
       WHERE user_id = ? AND application_type = ? AND application_id = ?
         AND DATE(attendance_at) = CURDATE()`,
      [userId, type, application.id],
    );
    const done = today.map((row) => row.attendance_type as string);

    const conflict = done.includes(attendanceType)
      ? "Kamu sudah mencatat absensi jenis ini hari ini."
      : attendanceType === "check_out" && !done.includes("check_in")
        ? "Lakukan absen masuk dulu sebelum absen pulang."
        : null;

    if (conflict) {
      return NextResponse.json({ message: conflict }, { status: 409 });
    }

    if (photo instanceof File) {
      const head = Buffer.from(await photo.slice(0, 4).arrayBuffer()).toString("hex");
      const valid = photo.type === "image/png" ? head === "89504e47" : head.startsWith("ffd8ff");

      if (!valid) {
        return NextResponse.json({ message: "File foto rusak atau bukan gambar." }, { status: 400 });
      }
    }

    if (photo instanceof File) {
      const bytes = Buffer.from(await photo.arrayBuffer());
      const uploadDirectory = join(
        process.cwd(),
        "storage",
        "private",
        "attendances",
      );

      await mkdir(uploadDirectory, { recursive: true });

      const extension = photo.type === "image/png" ? "png" : "jpg";
      const filename = `${randomUUID()}.${extension}`;
      const filePath = join(uploadDirectory, filename);

      await writeFile(filePath, bytes);
      savedPhotoPath = `storage/private/attendances/${filename}`;
    }

    const status = attendanceType === "izin_sakit" ? "izin" : "hadir";

    const [result] = await db.execute<ResultSetHeader>(
      `INSERT INTO attendances
       (user_id, application_type, application_id, attendance_type,
        location, note, photo_path, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        type,
        application.id,
        attendanceType,
        location.trim(),
        typeof note === "string" ? note.trim() || null : null,
        savedPhotoPath,
        status,
      ],
    );

    return NextResponse.json(
      {
        message: "Absensi berhasil disimpan.",
        id: result.insertId,
      },
      { status: 201 },
    );
  } catch (error) {
    if (savedPhotoPath) {
      try {
        await unlink(join(process.cwd(), "storage", "private", "attendances", basename(savedPhotoPath)));
      } catch {
        // Abaikan jika file sementara tidak ditemukan.
      }
    }

    console.error("POST attendance error:", error);

    return NextResponse.json(
      { message: "Gagal menyimpan absensi." },
      { status: 500 },
    );
  }
}
