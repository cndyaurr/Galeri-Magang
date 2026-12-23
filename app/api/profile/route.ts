import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { authenticateApplicant } from "@/lib/application-upload";
import { getParticipantState } from "@/lib/participant";
import { hashPassword, verifyPassword } from "@/lib/password";

const fail = (message: string, status = 400) => NextResponse.json({ message }, { status });

// Peserta yang sudah diterima tetap melihat data itu walau sedang mendaftar lagi.
async function latest(userId: number) {
  const { accepted } = await getParticipantState(userId);
  const [rows] = await db.execute<RowDataPacket[]>(
    `SELECT id, 'magang' AS type, created_at, status, nama, nik,
       DATE_FORMAT(tanggal_lahir,'%Y-%m-%d') AS tanggalLahir, jenis_kelamin AS gender,
       domisili, telepon, jurusan, asal_instansi AS institusi, semester, pembimbing,
       telepon_pembimbing AS teleponPembimbing,
       DATE_FORMAT(mulai_magang,'%Y-%m-%d') AS tanggalMulai,
       DATE_FORMAT(selesai_magang,'%Y-%m-%d') AS tanggalSelesai,
       program_studi AS programStudi, NULL AS lowongan, NULL AS pendidikan, NULL AS usia
     FROM internship_applications WHERE user_id = ?
     UNION ALL
     SELECT id, 'kerja', created_at, status, nama, nik,
       DATE_FORMAT(tanggal_lahir,'%Y-%m-%d'), jenis_kelamin, domisili, telepon,
       NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, posisi_dilamar, pendidikan, usia
     FROM job_applications WHERE user_id = ?
     ORDER BY created_at DESC`,
    [userId, userId],
  );
  return (
    rows.find((row) => row.type === accepted?.application_type && row.id === accepted?.id) ??
    rows[0] ??
    null
  );
}

// Semua data yang pernah dikirim peserta. Lokasi file di server tidak ikut dikirim.
export async function GET(request: NextRequest) {
  const user = await authenticateApplicant(request);
  if (!user) return fail("Silakan login terlebih dahulu.", 401);

  try {
    const [internships] = await db.execute<RowDataPacket[]>(
      `SELECT id, 'magang' AS type, created_at, status, nama, nik,
         DATE_FORMAT(tanggal_lahir,'%Y-%m-%d') AS tanggalLahir, jenis_kelamin AS gender,
         domisili, telepon, jurusan, asal_instansi AS institusi, semester, pembimbing,
         telepon_pembimbing AS teleponPembimbing,
         DATE_FORMAT(mulai_magang,'%Y-%m-%d') AS tanggalMulai,
         DATE_FORMAT(selesai_magang,'%Y-%m-%d') AS tanggalSelesai,
         program_studi AS programStudi, documents
       FROM internship_applications WHERE user_id = ?`,
      [user.userId],
    );
    const [jobs] = await db.execute<RowDataPacket[]>(
      `SELECT id, 'kerja' AS type, created_at, status, nama, nik,
         DATE_FORMAT(tanggal_lahir,'%Y-%m-%d') AS tanggalLahir, jenis_kelamin AS gender,
         domisili, telepon, posisi_dilamar AS lowongan, pendidikan, usia, documents
       FROM job_applications WHERE user_id = ?`,
      [user.userId],
    );

    const applications = [...internships, ...jobs]
      .sort((a, b) => b.created_at - a.created_at || b.id - a.id)
      .map((row) => {
        const documents =
          typeof row.documents === "string" ? JSON.parse(row.documents) : row.documents;
        return { ...row, documents: Object.keys(documents ?? {}) };
      });
    const editable = await latest(user.userId);

    return NextResponse.json({
      nama: user.name,
      email: user.email,
      applications,
      editableKey: editable ? `${editable.type}:${editable.id}` : null,
    });
  } catch (error) {
    console.error("PROFILE ERROR:", error);
    return fail("Gagal memuat profil.", 500);
  }
}

// Hanya data kontak yang boleh diubah; data identitas sudah dipakai untuk verifikasi.
export async function PATCH(request: NextRequest) {
  const user = await authenticateApplicant(request);
  if (!user) return fail("Silakan login terlebih dahulu.", 401);
  const body = await request.json().catch(() => null);
  const text = (key: string) => String(body?.[key] ?? "").trim();

  if (!/^[0-9+\- ]{8,20}$/.test(text("telepon"))) return fail("Nomor telepon tidak valid.");
  if (!text("domisili") || text("domisili").length > 1000) return fail("Domisili wajib diisi.");
  if (text("pembimbing").length > 100 || text("teleponPembimbing").length > 30) {
    return fail("Data pembimbing terlalu panjang.");
  }

  const data = await latest(user.userId);
  if (!data) return fail("Kamu belum punya pendaftaran untuk diperbarui.", 404);

  if (data.type === "magang") {
    await db.execute(
      `UPDATE internship_applications SET telepon = ?, domisili = ?, pembimbing = ?,
       telepon_pembimbing = ? WHERE id = ? AND user_id = ?`,
      [text("telepon"), text("domisili"), text("pembimbing") || null,
        text("teleponPembimbing") || null, data.id, user.userId],
    );
  } else {
    await db.execute(
      "UPDATE job_applications SET telepon = ?, domisili = ? WHERE id = ? AND user_id = ?",
      [text("telepon"), text("domisili"), data.id, user.userId],
    );
  }
  return NextResponse.json({ message: "Perubahan disimpan." });
}

// Ganti kata sandi.
export async function POST(request: NextRequest) {
  const user = await authenticateApplicant(request);
  if (!user) return fail("Silakan login terlebih dahulu.", 401);
  const body = await request.json().catch(() => null);
  const current = String(body?.currentPassword ?? "");
  const next = String(body?.newPassword ?? "");
  if (next.length < 8 || next.length > 100) return fail("Kata sandi baru harus 8–100 karakter.");

  const [rows] = await db.execute<RowDataPacket[]>(
    "SELECT password_hash FROM users WHERE id = ?",
    [user.userId],
  );
  if (!rows[0] || !(await verifyPassword(current, rows[0].password_hash))) {
    return fail("Kata sandi saat ini salah.");
  }
  await db.execute("UPDATE users SET password_hash = ? WHERE id = ?", [
    await hashPassword(next), user.userId,
  ]);
  return NextResponse.json({ message: "Kata sandi diubah." });
}
