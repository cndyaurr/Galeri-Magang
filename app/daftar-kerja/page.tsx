
"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";

const MAX_PHOTO_SIZE = 2 * 1024 * 1024;
const MAX_PDF_SIZE = 5 * 1024 * 1024;

const documentFields = [
  { id: "cv", label: "10. CV / Daftar Riwayat Hidup" },
  { id: "ktp", label: "11. KTP" },
  { id: "kk", label: "12. KK" },
  { id: "ijazah", label: "13. Ijazah Terakhir" },
];

const inputClass =
  "w-full rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-4 py-3 text-sm text-[#302C28] outline-none transition focus:border-[#A85F46] focus:ring-2 focus:ring-[#A85F46]/20 dark:border-[#3D3833] dark:bg-[#2C2824] dark:text-[#F5F0EB] dark:placeholder:text-[#96908A]";

const labelClass =
  "mb-1.5 block text-sm font-semibold text-[#302C28] dark:text-[#F5F0EB]";

export default function DaftarKerjaPage() {
  const [isDark, setIsDark] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [documents, setDocuments] = useState<Record<string, File | null>>({
    cv: null,
    ktp: null,
    kk: null,
    ijazah: null,
  });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    nama: "",
    nik: "",
    tanggalLahir: "",
    lowongan: "",
    pendidikan: "",
    jenisKelamin: "",
    usia: "",
    domisili: "",
    telepon: "",
  });

  const photoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const dark = savedTheme === "dark";
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("rumah-magang-theme", next ? "dark" : "light");
  }

  function updateField(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setMessage("Foto harus menggunakan format JPG atau PNG.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_PHOTO_SIZE) {
      setMessage("Ukuran foto maksimal 2 MB.");
      e.target.value = "";
      return;
    }

    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
    setMessage("");
  }

  function handleDocumentChange(
    id: string,
    e: ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setMessage(`${file.name} harus berformat PDF.`);
      e.target.value = "";
      return;
    }

    if (file.size > MAX_PDF_SIZE) {
      setMessage(`Ukuran ${file.name} maksimal 5 MB.`);
      e.target.value = "";
      return;
    }

    setDocuments((previous) => ({ ...previous, [id]: file }));
    setMessage("");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!photo) {
      setMessage("Silakan unggah foto formal terlebih dahulu.");
      return;
    }

    if (form.nik.length !== 16 || !/^\d{16}$/.test(form.nik)) {
      setMessage("NIK harus terdiri dari tepat 16 angka.");
      return;
    }

    const missingDocument = documentFields.find(
      (item) => !documents[item.id]
    );

    if (missingDocument) {
      setMessage(`Silakan unggah ${missingDocument.label}.`);
      return;
    }

    setIsSubmitting(true);

    // Belum terhubung ke API atau database.
    setTimeout(() => {
      setIsSubmitting(false);
      setMessage(
        "Validasi berhasil. Data belum disimpan ke database karena API pendaftaran belum dihubungkan."
      );
    }, 500);
  }

  const pageText = "text-[#302C28] dark:text-[#F5F0EB]";
  const mutedText = "text-[#635D59] dark:text-[#B1AAA4]";
  const cardClass =
    "rounded-2xl border border-[#E3DAD3] bg-white p-6 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E]";

  return (
    <div className={`min-h-screen bg-[#F6ECE0] font-sans text-[#302C28] transition-colors dark:bg-[#1A1816] ${pageText}`}>
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E3DAD3] bg-[#F6ECE0]/95 backdrop-blur dark:border-[#3D3833] dark:bg-[#1A1816]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/beranda" className="flex shrink-0 items-center gap-2">
            <Image
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <span className="font-bold tracking-tight">Rumah Magang</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link href="/beranda" className={`${mutedText} hover:text-[#A85F46]`}>
              Dashboard
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1 font-semibold text-[#A85F46]"
                aria-expanded={dropdownOpen}
              >
                Pendaftaran
                <span className="text-xs">{dropdownOpen ? "▲" : "▼"}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full z-50 mt-3 w-48 overflow-hidden rounded-xl border border-[#E3DAD3] bg-white py-2 shadow-lg dark:border-[#3D3833] dark:bg-[#24211E]">
                  <Link
                    href="/daftar-magang"
                    className="block px-4 py-2.5 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Daftar Magang
                  </Link>
                  <Link
                    href="/daftar-kerja"
                    className="block px-4 py-2.5 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Daftar Kerja
                  </Link>
                </div>
              )}
            </div>

            <Link href="/kerja-status-pendaftaran" className={`${mutedText} hover:text-[#A85F46]`}>
              Status Seleksi
            </Link>
            <Link href="/absensi" className={`${mutedText} hover:text-[#A85F46]`}>
              Absensi
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Ganti tema"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3DAD3] bg-white text-lg dark:border-[#3D3833] dark:bg-[#24211E]"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            <Link
              href="/profil-magang"
              className="flex items-center gap-2 rounded-full border border-[#E3DAD3] bg-white px-2 py-1.5 text-sm dark:border-[#3D3833] dark:bg-[#24211E]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A85F46] text-xs font-bold text-white">
                A
              </span>
              <span className="hidden sm:inline">amarazoeya</span>
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full border border-[#E3DAD3] opacity-50 dark:border-[#3D3833]" />
        <div className="pointer-events-none absolute -right-40 top-96 h-96 w-96 rounded-full border border-[#E3DAD3] opacity-50 dark:border-[#3D3833]" />

        <section className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* SIDEBAR */}
            <aside className="flex flex-col gap-6 lg:col-span-4">
              <div className={cardClass}>
                <h2 className="mb-6 text-xl font-bold">Tahapan Pendaftaran</h2>

                <ol className="space-y-5">
                  {[
                    ["Login", "Masuk atau buat akun"],
                    ["Daftar Kerja", "Pilih lowongan kerja"],
                    ["Pengisian Data", "Lengkapi data diri dan dokumen"],
                    ["Konfirmasi Admin", "Admin akan memverifikasi data"],
                    ["Menunggu Status", "Pantau status pendaftaran"],
                    ["Selesai", "Selamat! Lamaranmu siap diproses"],
                  ].map(([title, description], index) => (
                    <li
                      key={title}
                      className={`flex items-start gap-3 rounded-lg ${
                        index === 2
                          ? "border border-[#A85F46]/30 bg-[#F2E8DC] p-3 dark:bg-[#2C2824]"
                          : ""
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          index < 2
                            ? "bg-[#78845B] text-white dark:bg-[#8B9A6D]"
                            : index === 2
                              ? "bg-[#A85F46] text-white dark:bg-[#D97B5E]"
                              : "bg-[#E9E1DB] text-[#635D59] dark:bg-[#34302C] dark:text-[#B1AAA4]"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{title}</p>
                        <p className={`mt-1 text-xs ${mutedText}`}>
                          {description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={cardClass}>
                <h3 className="mb-2 font-bold">Butuh Bantuan?</h3>
                <p className={`text-sm leading-6 ${mutedText}`}>
                  Jika ada kendala saat pendaftaran, hubungi kami melalui WhatsApp.
                </p>
                <a
                  href="https://wa.me/6285707210207"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-4 py-3 text-sm font-semibold hover:bg-[#E9E1DB] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                >
                  <span>☎</span> Hubungi Kami
                </a>
              </div>
            </aside>

            {/* FORM */}
            <div className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className={`${cardClass} flex flex-col gap-8 sm:p-8`}
              >
                <div className="flex flex-col justify-between gap-3 border-b border-[#E3DAD3] pb-5 dark:border-[#3D3833] sm:flex-row sm:items-center">
                  <div>
                    <h1 className="text-2xl font-bold">Form Pendaftaran Kerja</h1>
                    <p className={`mt-2 text-sm ${mutedText}`}>
                      Lengkapi data diri dan unggah dokumen yang diperlukan dengan benar.
                    </p>
                  </div>
                  <span className="w-fit shrink-0 rounded-full bg-[#A85F46] px-4 py-2 text-xs font-semibold text-white dark:bg-[#D97B5E] dark:text-[#1A1816]">
                    Langkah 3 dari 6
                  </span>
                </div>

                {/* DATA DIRI */}
                <section className="space-y-5">
                  <h2 className="text-xl font-bold">Data Diri</h2>

                  <div className="flex flex-col gap-4 rounded-xl border border-[#E3DAD3] bg-[#F2E8DC] p-4 dark:border-[#3D3833] dark:bg-[#2C2824] sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="relative flex h-28 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E3DAD3] bg-[#BA1A1A] text-white"
                    >
                      {photoPreview ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={photoPreview}
                          alt="Preview foto formal"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-center text-xs font-semibold">
                          <span className="block text-3xl">📷</span>
                          FOTO 4x6
                        </span>
                      )}
                    </button>

                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/jpeg,image/png"
                      className="hidden"
                      onChange={handlePhotoChange}
                    />

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">
                        Foto Formal (Background Merah){" "}
                        <span className="rounded-full bg-[#BA1A1A] px-2 py-1 text-xs text-white">
                          Wajib
                        </span>
                      </p>
                      <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
                        Format JPG/PNG maksimal 2 MB. Foto ini dapat digunakan sebagai foto profil setelah proses penyimpanan terhubung.
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => photoInputRef.current?.click()}
                          className="rounded-lg border border-[#E3DAD3] bg-white px-4 py-2 text-sm font-semibold dark:border-[#3D3833] dark:bg-[#24211E]"
                        >
                          ↑ Upload Foto
                        </button>
                        <span className={`text-xs ${mutedText}`}>
                          {photo ? photo.name : "Belum ada foto dipilih"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>1. Nama Lengkap</label>
                      <input
                        name="nama"
                        value={form.nama}
                        onChange={updateField}
                        required
                        placeholder="Masukkan nama lengkap"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>2. No. Identitas / NIK</label>
                      <input
                        name="nik"
                        value={form.nik}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            nik: e.target.value.replace(/\D/g, "").slice(0, 16),
                          }))
                        }
                        required
                        inputMode="numeric"
                        placeholder="16 digit NIK sesuai KTP"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>3. Tanggal Lahir</label>
                      <input
                        name="tanggalLahir"
                        type="date"
                        value={form.tanggalLahir}
                        onChange={updateField}
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>4. Pilih Lowongan</label>
                      <select
                        name="lowongan"
                        value={form.lowongan}
                        onChange={updateField}
                        required
                        className={inputClass}
                      >
                        <option value="">Pilih lowongan kerja</option>
                        {[
                          "UI/UX Designer",
                          "Frontend Developer",
                          "Backend Developer",
                          "Digital Marketing",
                          "Admin & Operasional",
                          "Data Analyst",
                          "Content Creator",
                        ].map((job) => (
                          <option key={job} value={job}>{job}</option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className={labelClass}>5. Pendidikan Terakhir</label>
                      <select
                        name="pendidikan"
                        value={form.pendidikan}
                        onChange={updateField}
                        required
                        className={inputClass}
                      >
                        <option value="">Pilih pendidikan terakhir</option>
                        {["SMA / SMK", "D3", "D4 / S1", "S2", "S3"].map((item) => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>6. Jenis Kelamin</label>
                      <select
                        name="jenisKelamin"
                        value={form.jenisKelamin}
                        onChange={updateField}
                        required
                        className={inputClass}
                      >
                        <option value="">Pilih</option>
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>7. Usia</label>
                      <input
                        name="usia"
                        type="number"
                        min="17"
                        max="65"
                        value={form.usia}
                        onChange={updateField}
                        required
                        placeholder="Contoh: 23"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>8. Domisili</label>
                      <input
                        name="domisili"
                        value={form.domisili}
                        onChange={updateField}
                        required
                        placeholder="Kota / Kabupaten saat ini"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>9. No. Telepon / HP</label>
                      <input
                        name="telepon"
                        type="tel"
                        value={form.telepon}
                        onChange={updateField}
                        required
                        placeholder="08xxxxxxxxxx"
                        className={inputClass}
                      />
                      <p className={`mt-1.5 text-xs ${mutedText}`}>
                        Pastikan nomor yang kamu masukkan aktif (WhatsApp).
                      </p>
                    </div>
                  </div>
                </section>

                {/* DOKUMEN */}
                <section className="space-y-5 border-t border-[#E3DAD3] pt-7 dark:border-[#3D3833]">
                  <div>
                    <h2 className="text-xl font-bold">Unggah Dokumen</h2>
                    <p className={`mt-2 text-sm ${mutedText}`}>
                      Pastikan semua dokumen terbaca dengan jelas dalam format PDF maksimal 5 MB.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {documentFields.map((item) => (
                      <label
                        key={item.id}
                        className="flex cursor-pointer flex-col gap-2 rounded-xl border border-dashed border-[#7C7671] bg-[#F2E8DC] p-4 transition hover:border-[#A85F46] hover:bg-[#E9E1DB] dark:border-[#96908A] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                      >
                        <span className="text-sm font-semibold">{item.label}</span>
                        <span className="text-xs font-medium text-[#A85F46] dark:text-[#D97B5E]">
                          Klik untuk upload • PDF maks. 5 MB
                        </span>
                        <input
                          type="file"
                          accept="application/pdf,.pdf"
                          className="sr-only"
                          onChange={(e) => handleDocumentChange(item.id, e)}
                        />
                        <span className={`truncate text-xs ${mutedText}`}>
                          {documents[item.id]?.name || "Belum ada file dipilih"}
                        </span>
                      </label>
                    ))}
                  </div>
                </section>

                {/* PESAN */}
                {message && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#A85F46]/30 bg-[#F2E8DC] p-4 text-sm leading-6 text-[#904C34] dark:bg-[#34302C] dark:text-[#EB9679]"
                  >
                    {message}
                  </div>
                )}

                {/* ACTION */}
                <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#E3DAD3] pt-6 dark:border-[#3D3833] sm:flex-row">
                  <Link
                    href="/beranda"
                    className="rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-7 py-3 text-center text-sm font-semibold hover:bg-[#E9E1DB] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                  >
                    Kembali
                  </Link>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-[#A85F46] px-9 py-3 text-sm font-semibold text-white transition hover:bg-[#904C34] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#D97B5E] dark:text-[#1A1816] dark:hover:bg-[#EB9679]"
                  >
                    {isSubmitting ? "Memeriksa..." : "Simpan"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        id="kontak"
        className="border-t border-[#E3DAD3] bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#2C2824]"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-9 border-b border-[#E3DAD3] pb-10 dark:border-[#3D3833] md:grid-cols-12">
            <div className="space-y-4 md:col-span-4">
              <div className="flex items-center gap-2">
                <Image
                  src="/images/logo-galeri-magang.png"
                  alt="Logo Rumah Magang"
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
                <span className="font-bold">Rumah Magang</span>
              </div>
              <p className={`text-sm leading-6 ${mutedText}`}>
                Menghubungkanmu dengan program magang berkualitas, lowongan kerja terkurasi, mentor berpengalaman, dan komunitas yang mendukung pertumbuhanmu.
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="mb-4 font-bold">Tautan</h3>
              <ul className={`space-y-3 text-sm ${mutedText}`}>
                <li><Link href="/beranda">Beranda</Link></li>
                <li><Link href="/beranda#tahapan">Tentang</Link></li>
                <li><Link href="/beranda">Program</Link></li>
                <li><a href="#kontak">Event</a></li>
                <li><a href="#kontak">FAQ</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="mb-4 font-bold">Layanan</h3>
              <ul className={`space-y-3 text-sm ${mutedText}`}>
                <li><Link href="/daftar-magang">Daftar Magang</Link></li>
                <li><Link href="/daftar-kerja">Daftar Kerja</Link></li>
                <li><Link href="/beranda">Keunggulan</Link></li>
                <li><Link href="/beranda">Testimoni</Link></li>
                <li><Link href="/beranda">Alumni</Link></li>
              </ul>
            </div>

            <div className="space-y-3 md:col-span-4">
              <h3 className="font-bold">Kontak</h3>
              <p className={`text-sm ${mutedText}`}>+62 857-0721-0207</p>
              <p className={`text-sm ${mutedText}`}>rumahmagangcorp@gmail.com</p>
              <p className={`text-sm leading-6 ${mutedText}`}>
                Trillium Office & Residence, Lantai 2, Jl. Pemuda No. 108–116, Kecamatan Genteng, Surabaya, Jawa Timur 60271
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Trillium+Office+Residence+Surabaya"
                target="_blank"
                rel="noreferrer"
                className="inline-block text-sm font-semibold text-[#A85F46] hover:underline dark:text-[#D97B5E]"
              >
                Lokasi Kami →
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
            <span className={`text-xs ${mutedText}`}>
              © 2026 Rumah Magang. Semua hak dilindungi.
            </span>
            <div className={`flex gap-6 text-xs ${mutedText}`}>
              <a href="#kontak">Kebijakan Privasi</a>
              <a href="#kontak">Syarat & Ketentuan</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
