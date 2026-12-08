// Jalankan sekali: node scripts/unduh-gambar.mjs
// Mengunduh gambar desain ke public/images/stitch lalu mengganti URL di kode.
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const folders = ["components/public", "app"];
const pattern = /https:\/\/lh3\.googleusercontent\.com\/[A-Za-z0-9_\-\/=]+/g;
const types = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const saved = new Map();
await mkdir("public/images/stitch", { recursive: true });

for (const folder of folders) {
  for (const name of await readdir(folder, { recursive: true })) {
    if (!name.endsWith(".tsx")) continue;
    const file = path.join(folder, name);
    let text = await readFile(file, "utf8");
    for (const url of new Set(text.match(pattern) ?? [])) {
      if (!saved.has(url)) {
        const res = await fetch(url).catch(() => null);
        const ext = res?.ok && types[res.headers.get("content-type")];
        if (!ext) {
          console.warn("Gagal diunduh:", url.slice(0, 80));
          continue;
        }
        const target = `images/stitch/${createHash("md5").update(url).digest("hex").slice(0, 10)}.${ext}`;
        await writeFile(`public/${target}`, Buffer.from(await res.arrayBuffer()));
        saved.set(url, `/${target}`);
      }
      text = text.replaceAll(url, saved.get(url));
    }
    await writeFile(file, text);
  }
}
console.log(`${saved.size} gambar disimpan.`);
