
"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";

const inputClass =
  "w-full rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-3 py-2.5 text-sm text-[#302C28] placeholder:text-[#9A918A] outline-none transition focus:border-[#A85F46] focus:ring-2 focus:ring-[#A85F46]/20 dark:border-[#3D3833] dark:bg-[#2C2824] dark:text-[#F5F0EB] dark:placeholder:text-[#96908A]";

const labelClass =
  "mb-1.5 block text-[13px] font-semibold text-[#302C28] dark:text-[#F5F0EB]";

const documents = [
  { id: "cv", label: "14. CV / Daftar Riwayat Hidup" },
  { id: "ktp", label: "15. KTP" },
  { id: "kk", label: "16. KK" },
  { id: "ijazah", label: "17. Ijazah Terakhir" },
  { id: "surat", label: "18. Surat Pengantar dari Kampus" },
  { id: "proposal", label: "19. Proposal" },
];

const programs = [
  "Hubungan Internasional",
  "Sastra Inggris",
  "Administrasi Bisnis",
  "Ilmu Komunikasi",
  "Hukum",
  "Psikologi",
  "Bisnis Digital",
  "Informatika",
  "Manajemen",
  "Akuntansi",
];

const steps = [
  ["Login", "Masuk atau buat akun"],
  ["Daftar Magang", "Pilih program magang"],
  ["Pengisian Data", "Lengkapi data diri dan dokumen"],
  ["Konfirmasi Admin", "Admin akan memverifikasi data"],
  ["Menunggu Status", "Pantau status pendaftaran"],
  ["Selesai", "Selamat! Kamu siap memulai magang"],
];

const footerLinks = {
  Tautan: [
    ["Beranda", "/beranda"],
    ["Tentang", "/beranda#tahapan"],
    ["Program", "/beranda#program"],
    ["Event", "#kontak"],
    ["FAQ", "#kontak"],
  ],
  Layanan: [
    ["Daftar Magang", "/daftar-magang"],
    ["Daftar Kerja", "/daftar-kerja"],
    ["Keunggulan", "/beranda#tahapan"],
    ["Testimoni", "/beranda#program"],
    ["Alumni", "/beranda#program"],
  ],
};

export default function DaftarMagangPage() {
  const [dark, setDark] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [photo, setPhoto] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoName, setPhotoName] = useState("");
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    const isDark = savedTheme === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("rumah-magang-theme", dark ? "dark" : "light");
  }, [dark]);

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
      if (event.key === "Escape") setDropdownOpen(false);
    }

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setMessage("Foto harus menggunakan format JPG atau PNG.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Ukuran foto maksimal 2 MB.");
      event.target.value = "";
      return;
    }

    setMessage("");
    setPhoto(URL.createObjectURL(file));
    setPhotoFile(file);
    setPhotoName(file.name);
  }

  function handleDocumentChange(
    event: ChangeEvent<HTMLInputElement>,
    id: string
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

    setMessage("");
    setFiles((previous) => ({ ...previous, [id]: file }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!photoFile) {
      setMessage("Silakan unggah foto formal terlebih dahulu.");
      return;
    }

    const requiredDocuments = documents.map((doc) => doc.id);
    const missingDocument = requiredDocuments.find((id) => !files[id]);

    if (missingDocument) {
      const documentName = documents.find(
        (doc) => doc.id === missingDocument
      )?.label;

      setMessage(`Silakan unggah dokumen ${documentName || missingDocument}.`);
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData(event.currentTarget);

      formData.append("photo", photoFile);

      for (const id of requiredDocuments) {
        const file = files[id];
        if (file) formData.append(id, file);
      }

      const response = await fetch("/api/applications/internship", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Pendaftaran magang gagal dikirim."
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
      setSubmitting(false);
    }
  }

  const Field = ({
    label,
    children,
    className = "",
  }: {
    label: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <div className={`min-w-0 ${className}`}>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );

  const Select = ({
    children,
    ...props
  }: React.SelectHTMLAttributes<HTMLSelectElement>) => (
    <select {...props} className={`${inputClass} ${props.className || ""}`}>
      {children}
    </select>
  );

  return (
    <div className="min-h-screen bg-[#F6ECE0] font-[Inter,sans-serif] text-[#302C28] transition-colors dark:bg-[#1A1816] dark:text-[#F5F0EB]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E3DAD3] bg-[#F6ECE0]/95 backdrop-blur dark:border-[#3D3833] dark:bg-[#1A1816]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/beranda" className="flex shrink-0 items-center gap-2">
            <img
              src="/images/logo-galeri-magang.png"
              alt="Logo Rumah Magang"
              className="h-10 w-10 object-contain"
            />
            <span className="font-[Plus_Jakarta_Sans,sans-serif] text-base font-bold tracking-tight">
              Rumah Magang
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-[13px] font-medium md:flex">
            <Link
              href="/beranda"
              className="text-[#635D59] transition hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white"
            >
              Dashboard
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                className="flex items-center gap-1 font-semibold text-[#A85F46] dark:text-[#D97B5E]"
              >
                Pendaftaran
                <svg
                  className={`h-4 w-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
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
                    className="block px-4 py-2.5 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                  >
                    Daftar Magang
                  </Link>
                  <Link
                    href="/daftar-kerja"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2.5 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                  >
                    Daftar Kerja
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/status-pendaftaran"
              className="text-[#635D59] transition hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white"
            >
              Status Seleksi
            </Link>
            <Link
              href="/absensi"
              className="text-[#635D59] transition hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white"
            >
              Absensi
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDark(!dark)}
              aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              aria-pressed={dark}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3DAD3] bg-white transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              {dark ? (
                <svg className="h-4 w-4 text-[#E5C370]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <Link
              href="/profil"
              className="flex items-center gap-2 rounded-full border border-[#E3DAD3] bg-white px-2.5 py-1.5 text-xs font-semibold dark:border-[#3D3833] dark:bg-[#24211E]"
            >
              <span className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-[#A85F46] text-white">
                {photo ? (
                  <img src={photo} alt="Foto profil" className="h-full w-full object-cover" />
                ) : (
                  "A"
                )}
              </span>
              <span className="hidden sm:inline">amarazoeya</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-0 h-full w-full text-[#E3DAD3] opacity-40 dark:text-[#3D3833]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path d="M-120 240 C260 110 620 400 980 220 C1220 100 1380 180 1560 120" stroke="currentColor" strokeWidth="1.25" />
          <path d="M-80 560 C320 420 680 680 1080 500 C1280 410 1420 480 1580 420" stroke="currentColor" strokeWidth="1.25" />
          <path d="M-100 820 C340 700 740 880 1140 740 C1320 680 1440 720 1560 680" stroke="currentColor" strokeWidth="1" />
        </svg>

        <section className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* SIDEBAR */}
            <aside className="flex flex-col gap-6 lg:col-span-4">
              <div className="flex flex-col gap-5 rounded-2xl border border-[#E3DAD3] bg-white p-5 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] sm:p-6">
                <h2 className="font-[Plus_Jakarta_Sans,sans-serif] text-xl font-semibold">
                  Tahapan Pendaftaran
                </h2>

                <ol className="flex flex-col gap-4">
                  {steps.map(([title, description], index) => {
                    const active = index === 2;
                    const completed = index < 2;

                    return (
                      <li
                        key={title}
                        className={`flex items-start gap-3 ${
                          active
                            ? "rounded-xl border border-[#A85F46]/30 bg-[#F2E8DC] p-3 dark:border-[#D97B5E]/40 dark:bg-[#2C2824]"
                            : ""
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                            active
                              ? "bg-[#A85F46] text-white dark:bg-[#D97B5E] dark:text-[#1A1816]"
                              : completed
                                ? "bg-[#78845B] text-white dark:bg-[#8B9A6D] dark:text-[#151F02]"
                                : "bg-[#E9E1DB] text-[#635D59] dark:bg-[#34302C] dark:text-[#B1AAA4]"
                          }`}
                        >
                          {index + 1}
                        </span>
                        <div>
                          <p className={`text-sm font-semibold ${active ? "text-[#904C34] dark:text-[#D97B5E]" : ""}`}>
                            {title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#635D59] dark:text-[#B1AAA4]">
                            {description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-[#E3DAD3] bg-white p-5 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] sm:p-6">
                <h3 className="font-[Plus_Jakarta_Sans,sans-serif] font-semibold">
                  Butuh Bantuan?
                </h3>
                <p className="text-sm leading-relaxed text-[#635D59] dark:text-[#B1AAA4]">
                  Jika ada kendala saat pendaftaran, hubungi kami melalui WhatsApp.
                </p>
                <a
                  href="https://wa.me/6285707210207"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 flex items-center justify-center gap-2 rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-4 py-2.5 text-sm font-semibold transition hover:bg-[#E9E1DB] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                >
                  <svg className="h-4 w-4 text-[#78845B] dark:text-[#E5C370]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Hubungi Kami
                </a>
              </div>
            </aside>

            {/* FORM */}
            <div className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-8 rounded-2xl border border-[#E3DAD3] bg-white p-5 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] sm:p-8"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-[#E3DAD3] pb-5 dark:border-[#3D3833] sm:flex-row sm:items-center">
                  <div>
                    <h1 className="font-[Plus_Jakarta_Sans,sans-serif] text-2xl font-bold">
                      Form Pendaftaran Magang
                    </h1>
                    <p className="mt-1 text-sm text-[#635D59] dark:text-[#B1AAA4]">
                      Lengkapi data diri dan unggah dokumen yang diperlukan dengan benar.
                    </p>
                  </div>
                  <span className="self-start whitespace-nowrap rounded-full bg-[#A85F46] px-3 py-1.5 text-xs font-semibold text-white dark:bg-[#D97B5E] dark:text-[#1A1816] sm:self-auto">
                    Langkah 3 dari 6
                  </span>
                </div>

                {/* DATA DIRI */}
                <section className="flex flex-col gap-5">
                  <h2 className="font-[Plus_Jakarta_Sans,sans-serif] text-xl font-semibold">
                    Data Diri
                  </h2>

                  {/* FOTO */}
                  <div className="flex flex-col gap-4 rounded-xl border border-[#E3DAD3] bg-[#F2E8DC] p-4 dark:border-[#3D3833] dark:bg-[#2C2824] sm:flex-row sm:items-center">
                    <label className="relative flex h-24 w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-[#E3DAD3] bg-[#BA1A1A] text-white dark:border-[#3D3833]">
                      {photo ? (
                        <img src={photo} alt="Preview foto formal" className="h-full w-full object-cover" />
                      ) : (
                        <span className="flex flex-col items-center gap-1 text-center">
                          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                            <circle cx="12" cy="13" r="4" />
                          </svg>
                          <span className="text-xs font-semibold">4x6</span>
                        </span>
                      )}
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                        className="sr-only"
                        onChange={handlePhotoChange}
                      />
                    </label>

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">Foto Formal (Background Merah)</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#635D59] dark:text-[#B1AAA4]">
                        Format JPG/PNG maks. 2MB. Setelah diunggah dan disimpan, foto ini otomatis menjadi foto profil akunmu dan dapat dibuka oleh admin saat verifikasi.
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E3DAD3] bg-white px-3 py-2 text-xs font-semibold transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]">
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <path d="m17 8-5-5-5 5M12 3v12" />
                          </svg>
                          Upload Foto
                          <input
                            type="file"
                            accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                            className="sr-only"
                            onChange={handlePhotoChange}
                          />
                        </label>
                        <span className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
                          {photoName || "Belum ada foto dipilih"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Field label="1. Nama Lengkap">
                      <input name="nama" required type="text" placeholder="Masukkan nama lengkap" className={inputClass} />
                    </Field>

                    <Field label="2. No. Identitas / NIK">
                      <input name="nik" required type="text" inputMode="numeric" maxLength={16} pattern="[0-9]{16}" placeholder="16 digit NIK sesuai KTP" className={`${inputClass} tabular-nums`} />
                    </Field>

                    <Field label="3. Tanggal Lahir">
                      <input name="tanggalLahir" required type="date" className={inputClass} />
                    </Field>

                    <Field label="4. Jurusan">
                      <input name="jurusan" required type="text" placeholder="Contoh: Teknik Informatika" className={inputClass} />
                    </Field>

                    <Field label="5. Universitas / Asal Sekolah" className="md:col-span-2">
                      <input name="asalInstansi" required type="text" placeholder="Nama perguruan tinggi atau sekolah asal" className={inputClass} />
                      <p className="mt-1.5 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                        Pilihan semester/kelas dan keterangan pembimbing menyesuaikan nama kampus atau sekolah yang kamu isi.
                      </p>
                    </Field>

                    <Field label="6. Jenis Kelamin">
                      <Select name="jenisKelamin" required defaultValue="">
                        <option value="" disabled>Pilih</option>
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </Select>
                    </Field>

                    <Field label="7. Semester / Kelas">
                      <Select name="semester" required defaultValue="">
                        <option value="" disabled>Pilih</option>
                        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                          <option key={n} value={`Semester ${n}`}>Semester {n}</option>
                        ))}
                        {["X", "XI", "XII"].map((n) => (
                          <option key={n} value={`Kelas ${n}`}>Kelas {n}</option>
                        ))}
                      </Select>
                    </Field>

                    <Field label="8. Domisili">
                      <input name="domisili" required type="text" placeholder="Kota / Kabupaten saat ini" className={inputClass} />
                    </Field>

                    <Field label="9. No. Telepon / HP">
                      <input name="telepon" required type="tel" placeholder="08xxxxxxxxxx" className={`${inputClass} tabular-nums`} />
                      <p className="mt-1.5 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                        Pastikan nomor yang kamu masukkan aktif (WhatsApp).
                      </p>
                    </Field>

                    <Field label="10. Dosen / Guru Pembimbing">
                      <input name="pembimbing" type="text" placeholder="Nama pembimbing atau isi (-)" className={inputClass} />
                    </Field>

                    <Field label="11. No. Telepon Dosen / Guru Pembimbing">
                      <input name="teleponPembimbing" type="tel" placeholder="Nomor aktif atau isi (-)" className={`${inputClass} tabular-nums`} />
                      <p className="mt-1.5 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                        Jika tidak ada dosen / guru pembimbing, isi dengan tanda (-).
                      </p>
                    </Field>

                    <Field label="12. Durasi Magang">
                      <div className="grid grid-cols-2 gap-2">
                        <input name="mulaiMagang" required type="date" aria-label="Mulai magang" className={inputClass} />
                        <input name="selesaiMagang" required type="date" aria-label="Sampai dengan" className={inputClass} />
                      </div>
                    </Field>

                    <Field label="13. Pilihan Program Studi">
                      <Select name="programStudi" required defaultValue="">
                        <option value="" disabled>Pilih program studi yang diminati</option>
                        {programs.map((program) => (
                          <option key={program} value={program}>{program}</option>
                        ))}
                      </Select>
                    </Field>
                  </div>
                </section>

                {/* DOKUMEN */}
                <section className="flex flex-col gap-5 border-t border-[#E3DAD3] pt-6 dark:border-[#3D3833]">
                  <div>
                    <h2 className="font-[Plus_Jakarta_Sans,sans-serif] text-xl font-semibold">
                      Unggah Dokumen
                    </h2>
                    <p className="mt-1 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                      Pastikan semua dokumen terbaca dengan jelas dalam format PDF maks. 5MB.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {documents.map((document) => (
                      <label
                        key={document.id}
                        className="flex cursor-pointer flex-col gap-2 rounded-xl border border-dashed border-[#7C7671] bg-[#F2E8DC] p-4 transition hover:bg-[#E9E1DB] dark:border-[#96908A] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                      >
                        <span className="text-[13px] font-semibold">{document.label}</span>
                        <span className="text-xs font-medium text-[#904C34] dark:text-[#D97B5E]">
                          {files[document.id]?.name || "Klik untuk upload • PDF maks. 5MB"}
                        </span>
                        <input
                          type="file"
                          accept=".pdf,application/pdf"
                          className="sr-only"
                          onChange={(event) => handleDocumentChange(event, document.id)}
                        />
                      </label>
                    ))}
                  </div>
                </section>

                {message && (
                  <div
                    role="status"
                    className="rounded-lg border border-[#A85F46]/30 bg-[#F2E8DC] px-4 py-3 text-sm text-[#904C34] dark:border-[#D97B5E]/30 dark:bg-[#2C2824] dark:text-[#D97B5E]"
                  >
                    {message}
                  </div>
                )}

                {/* ACTIONS */}
                <div className="flex items-center justify-between gap-4 border-t border-[#E3DAD3] pt-6 dark:border-[#3D3833]">
                  <Link
                    href="/beranda"
                    className="rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-5 py-3 text-sm font-semibold transition hover:bg-[#E9E1DB] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                  >
                    Kembali
                  </Link>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-lg bg-[#A85F46] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#904C34] disabled:opacity-60 dark:bg-[#D97B5E] dark:text-[#1A1816] dark:hover:bg-[#EB9679]"
                  >
                    {submitting ? "Mengirim..." : "Simpan"}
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
          <div className="grid grid-cols-1 gap-8 border-b border-[#E3DAD3] pb-8 dark:border-[#3D3833] md:grid-cols-12">
            <div className="flex flex-col gap-4 md:col-span-4">
              <div className="flex items-center gap-2">
                <img
                  src="/images/logo-galeri-magang.png"
                  alt="Logo Rumah Magang"
                  className="h-9 w-9 object-contain"
                />
                <span className="font-[Plus_Jakarta_Sans,sans-serif] font-bold">
                  Rumah Magang
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#635D59] dark:text-[#B1AAA4]">
                Menghubungkanmu dengan program magang berkualitas, lowongan kerja terkurasi, mentor berpengalaman, dan komunitas yang mendukung pertumbuhanmu.
              </p>
            </div>

            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading} className="flex flex-col gap-3 md:col-span-2">
                <h3 className="text-sm font-semibold">{heading}</h3>
                <ul className="flex flex-col gap-2">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-xs text-[#635D59] transition hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex flex-col gap-3 md:col-span-4">
              <h3 className="text-sm font-semibold">Kontak</h3>
              <a href="tel:+6285707210207" className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
                +62 857-0721-0207
              </a>
              <a href="mailto:rumahmagangcorp@gmail.com" className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
                rumahmagangcorp@gmail.com
              </a>
              <p className="text-xs leading-relaxed text-[#635D59] dark:text-[#B1AAA4]">
                Trillium Office &amp; Residence, Lantai 2, Jl. Pemuda No. 108–116, Kecamatan Genteng, Surabaya, Jawa Timur 60271
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Trillium+Office+Residence+Surabaya"
                target="_blank"
                rel="noreferrer"
                className="self-start text-xs font-semibold text-[#904C34] hover:underline dark:text-[#D97B5E]"
              >
                Lokasi Kami →
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center sm:flex-row sm:text-left">
            <span className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
              © 2026 Rumah Magang. Semua hak dilindungi.
            </span>
            <div className="flex gap-6">
              <a href="#kontak" className="text-xs text-[#635D59] hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white">
                Kebijakan Privasi
              </a>
              <a href="#kontak" className="text-xs text-[#635D59] hover:text-[#302C28] dark:text-[#B1AAA4] dark:hover:text-white">
                Syarat &amp; Ketentuan
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
