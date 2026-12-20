import type { RowDataPacket } from "mysql2";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import {
  createSessionToken,
  homeForRole,
  REMEMBER_MAX_AGE,
  safeNextPath,
  SESSION_COOKIE,
  sessionCookieOptions,
  type Role,
} from "@/lib/session";

const schema = z.object({
  email: z.email(),
  password: z.string().min(1).max(100),
  remember: z.boolean().optional().default(false),
  next: z.string().optional(),
});

type UserRow = RowDataPacket & {
  id: number;
  full_name: string;
  email: string;
  password_hash: string;
  role: Role;
};

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Email atau kata sandi tidak valid." },
      { status: 400 },
    );
  }

  try {
    const [rows] = await db.execute<UserRow[]>(
      `SELECT id, full_name, email, password_hash, role
       FROM users WHERE email = ? LIMIT 1`,
      [parsed.data.email.toLowerCase()],
    );

    const user = rows[0];

    if (
      !user ||
      !(await verifyPassword(parsed.data.password, user.password_hash))
    ) {
      return NextResponse.json(
        { message: "Email atau kata sandi salah." },
        { status: 401 },
      );
    }

    const role: Role = user.role === "admin" ? "admin" : "user";
    const redirectTo =
      safeNextPath(parsed.data.next) ?? homeForRole(role);

    const maxAge = parsed.data.remember ? REMEMBER_MAX_AGE : undefined;

    const token = await createSessionToken(
      {
        sub: String(user.id),
        name: user.full_name,
        email: user.email,
        role,
      },
      maxAge ?? 60 * 60 * 24,
    );

    const response = NextResponse.json({
      message: "Login berhasil.",
      redirectTo,
      user: {
        id: user.id,
        name: user.full_name,
        email: user.email,
        role,
      },
    });

    response.cookies.set(
      SESSION_COOKIE,
      token,
      sessionCookieOptions(maxAge),
    );

    return response;
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return NextResponse.json(
      { message: "Server atau database bermasalah." },
      { status: 500 },
    );
  }
}
