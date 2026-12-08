import type { RowDataPacket } from "mysql2";
import { z } from "zod";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/password";

const schema = z.object({ email: z.email(), password: z.string().min(1).max(100) });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ message: "Email atau kata sandi tidak valid." }, { status: 400 });
  }

  try {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT full_name, password_hash FROM users WHERE email = ?",
      [parsed.data.email.toLowerCase()],
    );
    const user = rows[0];
    if (!user || !(await verifyPassword(parsed.data.password, user.password_hash))) {
      return Response.json({ message: "Email atau kata sandi salah." }, { status: 401 });
    }
    return Response.json({ message: `Kata sandi benar. Halo, ${user.full_name}!` });
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Server atau database bermasalah." }, { status: 500 });
  }
}
