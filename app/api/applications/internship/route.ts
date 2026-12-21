import { NextRequest, NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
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

const DOCUMENT_FIELDS = [
  "cv",
  "ktp",
  "kk",
  "ijazah",
  "surat",
  "proposal",
] as const;

type InternshipStatusRow = RowDataPacket & {
  id: number;
  nama: string;
  status: "pending" | "diterima" | "ditolak";
  created_at: Date;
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
    const [rows] = await db.execute<InternshipStatusRow[]>(
      `SELECT id, nama, status, created_at
       FROM internship_applications
       WHERE user_id = ?
       ORDER BY id DESC
       LIMIT 1`,
      [user.userId],
    );

    return NextResponse.json({
      application: rows[0] ?? null,
    });
  } catch (error) {
    console.error("INTERNSHIP STATUS ERROR:", error);

    return NextResponse.json(
      { message: "Gagal mengambil status pendaftaran." },
      { status: 500 },
    );
  }
}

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

    const nama = getText(form, "nama", 100);
    const nik = getText(form, "nik", 16);
    const tanggalLahir = getText(form, "tanggalLahir", 10);
    const jurusan = getText(form, "jurusan", 150);
    const asalInstansi = getText(form, "asalInstansi", 150);
    const jenisKelamin = getText(form, "jenisKelamin", 30);
    const semester = getText(form, "semester", 30);
    const domisili = getText(form, "domisili", 1000);
    const telepon = getText(form, "telepon", 30);
    const pembimbing = getText(form, "pembimbing", 100, false);
    const teleponPembimbing = getText(
      form,
      "teleponPembimbing",
      30,
      false,
    );
    const mulaiMagang = getText(form, "mulaiMagang", 10);
    const selesaiMagang = getText(form, "selesaiMagang", 10);
    const programStudi = getText(form, "programStudi", 100);

    if (!/^\d{16}$/.test(nik)) {
      return NextResponse.json(
        { message: "NIK harus terdiri dari 16 digit angka." },
        { status: 400 },
      );
    }

    if (!isValidDate(tanggalLahir) ||
        !isValidDate(mulaiMagang) ||
        !isValidDate(selesaiMagang)) {
      return NextResponse.json(
        { message: "Format tanggal tidak valid." },
        { status: 400 },
      );
    }

    if (selesaiMagang < mulaiMagang) {
      return NextResponse.json(
        { message: "Tanggal selesai magang harus setelah tanggal mulai." },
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
      "internship",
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
        "internship",
        field,
        MAX_DOCUMENT_SIZE,
        "pdf",
      );

      uploadedFiles.push(filePath);
      documentPaths[field] = filePath;
    }

    try {
      const [result] = await db.execute<ResultSetHeader>(
        `INSERT INTO internship_applications (
          user_id,
          nama,
          nik,
          tanggal_lahir,
          jurusan,
          asal_instansi,
          jenis_kelamin,
          semester,
          domisili,
          telepon,
          pembimbing,
          telepon_pembimbing,
          mulai_magang,
          selesai_magang,
          program_studi,
          photo_path,
          documents
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          user.userId,
          nama,
          nik,
          tanggalLahir,
          jurusan,
          asalInstansi,
          jenisKelamin,
          semester,
          domisili,
          telepon,
          pembimbing || null,
          teleponPembimbing || null,
          mulaiMagang,
          selesaiMagang,
          programStudi,
          photoPath,
          JSON.stringify(documentPaths),
        ],
      );

      return NextResponse.json(
        {
          message: "Pendaftaran magang berhasil dikirim.",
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
