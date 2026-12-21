import type { ResultSetHeader } from "mysql2";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import {
  createSessionToken,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/session";

const schema = z.object({
  fullName: z.string().trim().min(3).max(100),
  email: z.email().max(191),
  password: z.string().min(8).max(100),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0].message },
      { status: 400 },
    );
  }

  const { fullName, email, password } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  try {
    const [result] = await db.execute<ResultSetHeader>(
      `INSERT INTO users (full_name, email, password_hash)
       VALUES (?, ?, ?)`,
      [fullName, normalizedEmail, await hashPassword(password)],
    );

    const token = await createSessionToken(
      {
        sub: String(result.insertId),
        name: fullName,
        email: normalizedEmail,
        role: "user",
      },
      60 * 60 * 24,
    );

    const response = NextResponse.json(
      {
        message: "Akun berhasil dibuat.",
        redirectTo: "/beranda",
      },
      { status: 201 },
    );

    response.cookies.set(
      SESSION_COOKIE,
      token,
      sessionCookieOptions(60 * 60 * 24),
    );

    return response;
  } catch (error) {
    if ((error as { code?: string }).code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { message: "Email sudah terdaftar." },
        { status: 409 },
      );
    }

    console.error("REGISTER ERROR:", error);

    return NextResponse.json(
      { message: "Server atau database bermasalah." },
      { status: 500 },
    );
  }
}
