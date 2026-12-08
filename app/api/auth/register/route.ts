import { z } from "zod";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/password";

const schema = z.object({
  fullName: z.string().trim().min(3, "Nama minimal 3 karakter.").max(100),
  email: z.email("Format email tidak valid.").max(191),
  password: z.string().min(8, "Kata sandi minimal 8 karakter.").max(100),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ message: parsed.error.issues[0].message }, { status: 400 });
  }
  const { fullName, email, password } = parsed.data;

  try {
    await db.execute("INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)", [
      fullName,
      email.toLowerCase(),
      await hashPassword(password),
    ]);
  } catch (error) {
    if ((error as { code?: string }).code === "ER_DUP_ENTRY") {
      return Response.json({ message: "Email sudah terdaftar." }, { status: 409 });
    }
    console.error(error);
    return Response.json({ message: "Server atau database bermasalah." }, { status: 500 });
  }
  return Response.json({ message: "Akun berhasil dibuat. Silakan masuk." }, { status: 201 });
}
