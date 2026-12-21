
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";

type DocumentKey = "cv" | "ktp" | "kk" | "ijazah";

type FormData = {
  name: string;
  nik: string;
  birthDate: string;
  vacancy: string;
  education: string;
  gender: string;
  age: string;
  domicile: string;
  phone: string;
};

type Documents = Record<DocumentKey, File | null>;

const initialForm: FormData = {
  name: "",
  nik: "",
  birthDate: "",
  vacancy: "",
  education: "",
  gender: "",
  age: "",
  domicile: "",
  phone: "",
};

const documentFields: {
  id: DocumentKey;
  title: string;
  description: string;
}[] = [
  {
    id: "cv",
    title: "Curriculum Vitae (CV)",
    description: "Unggah CV terbaru dalam format PDF.",
  },
  {
    id: "ktp",
    title: "Kartu Tanda Penduduk (KTP)",
    description: "Unggah scan atau foto KTP yang jelas.",
  },
  {
    id: "kk",
    title: "Kartu Keluarga (KK)",
    description: "Unggah dokumen Kartu Keluarga.",
  },
  {
    id: "ijazah",
    title: "Ijazah Terakhir",
    description: "Unggah ijazah atau surat keterangan lulus.",
  },
];

export default function DaftarKerjaPage() {
  const [form, setForm] = useState<FormData>(initialForm);

  const [documents, setDocuments] = useState<Documents>({
    cv: null,
    ktp: null,
    kk: null,
    ijazah: null,
  });

  const [photo, setPhoto] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [isDark, setIsDark] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const photoInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // MEMUAT TEMA
  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const isSavedDark = savedTheme === "dark";

    setIsDark(isSavedDark);
    document.documentElement.classList.toggle("dark", isSavedDark);
  }, []);

  // MENGUBAH TEMA
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);

    localStorage.setItem(
      "rumah-magang-theme",
      isDark ? "dark" : "light"
    );
  }, [isDark]);

  // MENUTUP DROPDOWN SAAT KLIK DI LUAR
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  function toggleTheme() {
    setIsDark((previous) => !previous);
  }

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // UPLOAD FOTO
  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Foto harus menggunakan format JPG atau PNG.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Ukuran foto maksimal 2 MB.");
      event.target.value = "";
      return;
    }

    setPhoto(file);
    setMessage("");
  }

  // UPLOAD DOKUMEN
  function handleDocumentChange(
    event: ChangeEvent<HTMLInputElement>,
    documentId: DocumentKey
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setMessage("Dokumen harus menggunakan format PDF.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Ukuran setiap dokumen maksimal 5 MB.");
      event.target.value = "";
      return;
    }

    setDocuments((previous) => ({
      ...previous,
      [documentId]: file,
    }));

    setMessage("");
  }

  // SUBMIT FORM
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!photo) {
      setMessage("Silakan unggah foto profil terlebih dahulu.");
      return;
    }

    const missingDocument = documentFields.find(
      (item) => !documents[item.id]
    );

    if (missingDocument) {
      setMessage(`Silakan unggah ${missingDocument.title}.`);
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new window.FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      formData.append("photo", photo);

      documentFields.forEach(({ id }) => {
        const file = documents[id];
        if (file) formData.append(id, file);
      });

      const response = await fetch("/api/applications/job", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Pendaftaran kerja gagal dikirim."
        );
      }

      window.location.href = "/status-pendaftaran";
      return;
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat mengirim pendaftaran."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[#E3DAD3] bg-white px-4 py-3 text-sm text-[#302C28] outline-none transition placeholder:text-[#A49A91] focus:border-[#A85F46] focus:ring-2 focus:ring-[#A85F46]/10 dark:border-[#3D3833] dark:bg-[#2C2824] dark:text-[#F5F0EB] dark:placeholder:text-[#96908A]";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#302C28] dark:text-[#F5F0EB]";

  return (
    <div
      className={
        isDark
          ? "min-h-screen bg-[#1A1816] text-[#F5F0EB] transition-colors"
          : "min-h-screen bg-[#F6ECE0] text-[#302C28] transition-colors"
      }
    >
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#E3DAD3] bg-[#F6ECE0]/95 backdrop-blur dark:border-[#3D3833] dark:bg-[#1A1816]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

          {/* LOGO */}
          <Link
            href="/beranda"
            className="flex shrink-0 items-center gap-2"
          >
            <Image
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />

            <span className="font-[Plus_Jakarta_Sans,sans-serif] text-base font-bold tracking-tight">
              Rumah Magang
            </span>
          </Link>

          {/* NAVIGASI */}
          <nav className="hidden items-center gap-6 text-[13px] font-medium md:flex">

            <Link
              href="/beranda"
              className="text-[#635D59] transition hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white"
            >
              Dashboard
            </Link>

            {/* DROPDOWN PENDAFTARAN */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                className="flex items-center gap-1 font-semibold text-[#A85F46] dark:text-[#D97B5E]"
              >
                Pendaftaran

                <svg
                  className={`h-4 w-4 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full mt-3 w-48 overflow-hidden rounded-xl border border-[#E3DAD3] bg-white py-1.5 shadow-lg dark:border-[#3D3833] dark:bg-[#24211E]">

                  <Link
                    href="/daftar-magang"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2.5 text-sm transition hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                  >
                    Daftar Magang
                  </Link>

                  <Link
                    href="/daftar-kerja"
                    onClick={() => setDropdownOpen(false)}
                    className="block bg-[#F2E8DC] px-4 py-2.5 text-sm font-semibold text-[#A85F46] dark:bg-[#34302C] dark:text-[#D97B5E]"
                  >
                    Daftar Kerja
                  </Link>

                </div>
              )}
            </div>

           <Link
  href="/kerja-status-pendaftaran"
  className="text-[#635D59] transition hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white"
>
  Status Seleksi
</Link>

            <Link
  href="/kerja-absensi"
  className="text-[#635D59] transition hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white"
>
  Absensi
</Link>

          </nav>

          {/* TEMA DAN PROFIL */}
          <div className="flex shrink-0 items-center gap-2">

            {/* TOMBOL TEMA */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark
                  ? "Aktifkan mode terang"
                  : "Aktifkan mode gelap"
              }
              aria-pressed={isDark}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3DAD3] bg-white transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              {isDark ? (
                <svg
                  className="h-4 w-4 text-[#E5C370]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            {/* PROFIL */}
            <Link
              href="/profil-kerja"
              className="flex items-center gap-2 rounded-full border border-[#E3DAD3] bg-white px-2.5 py-1.5 text-xs font-semibold transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              <span className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-[#A85F46] text-white">
                A
              </span>

              <span className="hidden sm:inline">
                Profil
              </span>
            </Link>

          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14">

        {/* JUDUL */}
        <div className="mb-8">
          <Link
            href="/beranda"
            className="text-sm font-medium text-[#A85F46] hover:underline"
          >
            ← Kembali ke Beranda
          </Link>

          <div className="mt-5">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#78845B]">
              Rumah Magang
            </p>

            <h1 className="text-3xl font-bold text-[#302C28] dark:text-[#F5F0EB] md:text-4xl">
              Formulir Pendaftaran Kerja
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#635D59] dark:text-[#B1AAA4]">
              Lengkapi informasi diri dan dokumen persyaratan untuk
              mengajukan pendaftaran kerja.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">

          {/* FOTO PROFIL */}
          <section className="rounded-3xl border border-[#E3DAD3] bg-white p-6 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] md:p-8">

            <div className="mb-6">
              <h2 className="text-xl font-bold text-[#302C28] dark:text-[#F5F0EB]">
                Foto Profil
              </h2>

              <p className="mt-1 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                Gunakan foto yang jelas dan terlihat profesional.
              </p>
            </div>

            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">

              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-[#DDBB69] bg-[#F6ECE0] dark:bg-[#2C2824]">
                {photo ? (
                  <img
                    src={URL.createObjectURL(photo)}
                    alt="Pratinjau foto profil"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-4xl">👤</span>
                )}
              </div>

              <div>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={handlePhotoChange}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  className="rounded-xl bg-[#A85F46] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#904C34]"
                >
                  Pilih Foto
                </button>

                <p className="mt-2 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                  Format JPG atau PNG, maksimal 2 MB.
                </p>

                {photo && (
                  <p className="mt-2 text-sm font-medium text-[#78845B]">
                    {photo.name}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* DATA DIRI */}
          <section className="rounded-3xl border border-[#E3DAD3] bg-white p-6 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] md:p-8">

            <div className="mb-7">
              <h2 className="text-xl font-bold text-[#302C28] dark:text-[#F5F0EB]">
                Informasi Pribadi
              </h2>

              <p className="mt-1 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                Isi data sesuai identitas resmi.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              <div className="md:col-span-2">
                <label htmlFor="name" className={labelClass}>
                  Nama Lengkap
                </label>

                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="nik" className={labelClass}>
                  Nomor Induk Kependudukan (NIK)
                </label>

                <input
                  id="nik"
                  name="nik"
                  value={form.nik}
                  onChange={handleChange}
                  placeholder="16 digit NIK"
                  inputMode="numeric"
                  maxLength={16}
                  pattern="[0-9]{16}"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="birthDate" className={labelClass}>
                  Tanggal Lahir
                </label>

                <input
                  id="birthDate"
                  name="birthDate"
                  type="date"
                  value={form.birthDate}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="gender" className={labelClass}>
                  Jenis Kelamin
                </label>

                <select
                  id="gender"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Pilih jenis kelamin</option>
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>

              <div>
                <label htmlFor="age" className={labelClass}>
                  Usia
                </label>

                <input
                  id="age"
                  name="age"
                  type="number"
                  min="15"
                  max="70"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="Masukkan usia"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="education" className={labelClass}>
                  Pendidikan Terakhir
                </label>

                <select
                  id="education"
                  name="education"
                  value={form.education}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Pilih pendidikan</option>
                  <option value="SMP">SMP</option>
                  <option value="SMA/SMK">SMA/SMK</option>
                  <option value="D1">D1</option>
                  <option value="D2">D2</option>
                  <option value="D3">D3</option>
                  <option value="D4/S1">D4/S1</option>
                  <option value="S2">S2</option>
                  <option value="S3">S3</option>
                </select>
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Nomor Telepon / WhatsApp
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Contoh: 081234567890"
                  className={inputClass}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="domicile" className={labelClass}>
                  Alamat Domisili
                </label>

                <textarea
                  id="domicile"
                  name="domicile"
                  value={form.domicile}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      domicile: event.target.value,
                    }))
                  }
                  rows={3}
                  placeholder="Masukkan alamat domisili saat ini"
                  className={inputClass}
                  required
                />
              </div>

            </div>
          </section>

          {/* INFORMASI PEKERJAAN */}
          <section className="rounded-3xl border border-[#E3DAD3] bg-white p-6 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] md:p-8">

            <div className="mb-7">
              <h2 className="text-xl font-bold text-[#302C28] dark:text-[#F5F0EB]">
                Informasi Pekerjaan
              </h2>

              <p className="mt-1 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                Pilih posisi pekerjaan yang ingin dilamar.
              </p>
            </div>

            <div>
              <label htmlFor="vacancy" className={labelClass}>
                Posisi / Lowongan Pekerjaan
              </label>

              <select
                id="vacancy"
                name="vacancy"
                value={form.vacancy}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Pilih posisi pekerjaan</option>
                <option value="UI/UX Designer">UI/UX Designer</option>
                <option value="Graphic Designer">Graphic Designer</option>
                <option value="Web Developer">Web Developer</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Administrasi">Administrasi</option>
                <option value="Customer Service">Customer Service</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
          </section>

          {/* DOKUMEN */}
          <section className="rounded-3xl border border-[#E3DAD3] bg-white p-6 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] md:p-8">

            <div className="mb-7">
              <h2 className="text-xl font-bold text-[#302C28] dark:text-[#F5F0EB]">
                Dokumen Persyaratan
              </h2>

              <p className="mt-1 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                Pastikan dokumen terbaca dengan jelas.
              </p>
            </div>

            <div className="space-y-5">
              {documentFields.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E3DAD3] bg-[#F6ECE0]/50 p-5 dark:border-[#3D3833] dark:bg-[#2C2824]"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div>
                      <h3 className="font-semibold text-[#302C28] dark:text-[#F5F0EB]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                        {item.description}
                      </p>

                      <p className="mt-2 text-xs text-[#A85F46] dark:text-[#D97B5E]">
                        PDF, maksimal 5 MB
                      </p>

                      {documents[item.id] && (
                        <p className="mt-2 break-all text-sm font-medium text-[#78845B]">
                          ✓ {documents[item.id]?.name}
                        </p>
                      )}
                    </div>

                    <label className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#A85F46] px-5 py-3 text-sm font-semibold text-[#A85F46] transition hover:bg-[#A85F46] hover:text-white dark:border-[#D97B5E] dark:text-[#D97B5E] dark:hover:bg-[#D97B5E] dark:hover:text-[#1A1816]">
                      Unggah Dokumen

                      <input
                        type="file"
                        accept=".pdf,application/pdf"
                        className="hidden"
                        onChange={(event) =>
                          handleDocumentChange(event, item.id)
                        }
                      />
                    </label>

                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* PESAN */}
          {message && (
            <div
              role="status"
              className="rounded-xl border border-[#DDBB69] bg-[#DDBB69]/20 p-4 text-sm leading-6 text-[#302C28] dark:text-[#F5F0EB]"
            >
              {message}
            </div>
          )}

          {/* TOMBOL SUBMIT */}
          <div className="flex flex-col-reverse justify-between gap-4 sm:flex-row sm:items-center">

            <Link
              href="/beranda"
              className="text-center text-sm font-semibold text-[#635D59] transition hover:text-[#A85F46] dark:text-[#B1AAA4]"
            >
              Batal
            </Link>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-[#A85F46] px-8 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#904C34] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Mengirim..."
                : "Kirim Pendaftaran →"}
            </button>

          </div>
        </form>
      </main>

      {/* FOOTER */}
      <footer className="mt-12 border-t border-[#E3DAD3] bg-[#F0E2D5] dark:border-[#3D3833] dark:bg-[#24211E]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-center md:flex-row md:items-center md:justify-between md:px-8 md:text-left">

          <p className="text-sm font-semibold text-[#A85F46] dark:text-[#D97B5E]">
            Galeri Magang — Rumah Magang
          </p>

          <p className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
            © 2026 Galeri Magang. Semua hak dilindungi.
          </p>

        </div>
      </footer>
    </div>
  );
}
