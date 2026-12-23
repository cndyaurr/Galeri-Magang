import { randomUUID } from "node:crypto";
import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import {
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/session";

const PRIVATE_ROOT = path.join(process.cwd(), "storage", "private");

export async function authenticateApplicant(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const user = await verifySessionToken(token);

  if (!user || user.role !== "user") {
    return null;
  }

  const userId = Number(user.sub);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    return null;
  }

  return { ...user, userId };
}

export function getText(
  form: FormData,
  key: string,
  maxLength = 500,
  required = true,
) {
  const value = form.get(key);

  if (typeof value !== "string") {
    if (!required) return "";
    throw new Error(`Data ${key} wajib diisi.`);
  }

  const cleaned = value.trim();

  if (required && !cleaned) {
    throw new Error(`Data ${key} wajib diisi.`);
  }

  if (cleaned.length > maxLength) {
    throw new Error(`Data ${key} terlalu panjang.`);
  }

  return cleaned;
}

export function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

export async function savePrivateFile(
  value: FormDataEntryValue | null,
  userId: number,
  category: string,
  fieldName: string,
  maxSize: number,
  kind: "photo" | "pdf",
) {
  if (!(value instanceof File) || value.size === 0) {
    throw new Error(`File ${fieldName} wajib diunggah.`);
  }

  if (value.size > maxSize) {
    throw new Error(
      kind === "photo"
        ? "Ukuran foto maksimal 2 MB."
        : `Ukuran dokumen ${fieldName} maksimal 5 MB.`,
    );
  }

  const buffer = Buffer.from(await value.arrayBuffer());

  let extension = "";

  if (kind === "photo") {
    const isJpeg =
      value.type === "image/jpeg" &&
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff;

    const isPng =
      value.type === "image/png" &&
      buffer.length >= 8 &&
      buffer.subarray(0, 8).equals(
        Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      );

    if (!isJpeg && !isPng) {
      throw new Error("Foto harus berupa file JPG atau PNG yang valid.");
    }

    extension = isJpeg ? ".jpg" : ".png";
  } else {
    const isPdf =
      value.type === "application/pdf" &&
      buffer.length >= 5 &&
      buffer.subarray(0, 5).toString() === "%PDF-";

    if (!isPdf) {
      throw new Error(`File ${fieldName} harus berupa PDF yang valid.`);
    }

    extension = ".pdf";
  }

  const directory = path.join(
    PRIVATE_ROOT,
    String(userId),
    category,
  );

  await mkdir(directory, { recursive: true });

  const filename = `${randomUUID()}${extension}`;
  const absolutePath = path.join(directory, filename);

  await writeFile(absolutePath, buffer, { flag: "wx" });

  return path.relative(process.cwd(), absolutePath);
}

export async function removePrivateFiles(files: string[]) {
  const prefix = "storage/private/";

  await Promise.all(
    files.map(async (file) => {
      const normalized = file.replace(/\\\\/g, "/");

      if (!normalized.startsWith(prefix)) return;

      const segments = normalized.slice(prefix.length).split("/");

      if (
        segments.length < 2 ||
        segments.some((segment) => !segment || segment === "." || segment === "..")
      ) {
        return;
      }

      const absolutePath = path.join(PRIVATE_ROOT, ...segments);

      await unlink(absolutePath).catch(() => undefined);
    }),
  );
}
