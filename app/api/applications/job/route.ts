import { NextRequest, NextResponse } from "next/server";
import type { ResultSetHeader } from "mysql2";
import { db } from "@/lib/db";
import {
  authenticateApplicant,
  getText,
  isValidDate,
  savePrivateFile,
  removePrivateFiles,
  getActiveApplication,
} from "@/lib/application-upload";


const MAX_PHOTO_SIZE = 2 * 1024 * 1024;
const MAX_DOCUMENT_SIZE = 5 * 1024 * 1024;

const DOCUMENT_FIELDS = ["cv", "ktp", "kk", "ijazah"] as const;

export async function POST(request: NextRequest) {
  const user = await authenticateApplicant(request);

  if (!user) {
    return NextResponse.json(
      { message: "Silakan login sebagai peserta terlebih dahulu." },
      { status: 401 },
    );
  }

  try {
    const activeApplication = await getActiveApplication(user.userId);

    if (activeApplication) {
      const program =
        activeApplication.application_type === "magang" ? "magang" : "kerja";

      return NextResponse.json(
        {
          message: `Kamu masih memiliki pendaftaran ${program} yang ${
            activeApplication.status === "pending"
              ? "sedang menunggu verifikasi"
              : "sudah diterima"
          }. Kamu belum bisa mendaftar program lain.`,
          activeApplication,
        },
        { status: 409 },
      );
    }
  } catch (error) {
    console.error("ACTIVE APPLICATION CHECK ERROR:", error);

    return NextResponse.json(
      { message: "Gagal memeriksa pendaftaran sebelumnya. Silakan coba lagi." },
      { status: 500 },
    );
  }

  const uploadedFiles: string[] = [];

  try {
    const form = await request.formData();

    const nama = getText(form, "name", 100);
    const nik = getText(form, "nik", 16);
    const tanggalLahir = getText(form, "birthDate", 10);
    const posisiDilamar = getText(form, "vacancy", 150);
    const pendidikan = getText(form, "education", 100);
    const jenisKelamin = getText(form, "gender", 30);
    const usia = getText(form, "age", 10);
    const domisili = getText(form, "domicile", 1000);
    const telepon = getText(form, "phone", 30);

    if (!/^\d{16}$/.test(nik)) {
      return NextResponse.json(
        { message: "NIK harus terdiri dari 16 digit angka." },
        { status: 400 },
      );
    }

    if (!isValidDate(tanggalLahir)) {
      return NextResponse.json(
        { message: "Tanggal lahir tidak valid." },
        { status: 400 },
      );
    }

    if (!/^\d{1,3}$/.test(usia) || Number(usia) < 15 || Number(usia) > 100) {
      return NextResponse.json(
        { message: "Usia harus berupa angka antara 15 sampai 100." },
        { status: 400 },
      );
    }

    if (!["Laki-laki", "Perempuan"].includes(jenisKelamin)) {
      return NextResponse.json(
        { message: "Jenis kelamin tidak valid." },
        { status: 400 },
      );
    }

    const photoPath = await savePrivateFile(
      form.get("photo"),
      user.userId,
      "job",
      "Foto",
      MAX_PHOTO_SIZE,
      "photo",
    );

    uploadedFiles.push(photoPath);

    const documentPaths: Record<string, string> = {};

    for (const field of DOCUMENT_FIELDS) {
      const filePath = await savePrivateFile(
        form.get(field),
        user.userId,
        "job",
        field,
        MAX_DOCUMENT_SIZE,
        "pdf",
      );

      uploadedFiles.push(filePath);
      documentPaths[field] = filePath;
    }

    try {
      const [result] = await db.execute<ResultSetHeader>(
        `INSERT INTO job_applications (
          user_id,
          nama,
          nik,
          tanggal_lahir,
          posisi_dilamar,
          pendidikan,
          jenis_kelamin,
          usia,
          domisili,
          telepon,
          photo_path,
          documents
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          user.userId,
          nama,
          nik,
          tanggalLahir,
          posisiDilamar,
          pendidikan,
          jenisKelamin,
          usia,
          domisili,
          telepon,
          photoPath,
          JSON.stringify(documentPaths),
        ],
      );

      return NextResponse.json(
        {
          message: "Pendaftaran kerja berhasil dikirim.",
          applicationId: result.insertId,
          status: "pending",
        },
        { status: 201 },
      );
    } catch {
      await removePrivateFiles(uploadedFiles);

      return NextResponse.json(
        { message: "Gagal menyimpan pendaftaran ke database." },
        { status: 500 },
      );
    }
  } catch (error) {
    await removePrivateFiles(uploadedFiles);

    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan saat mengirim pendaftaran.",
      },
      { status: 400 },
    );
  }
}
