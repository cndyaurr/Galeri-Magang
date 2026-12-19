
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Participant = {
  id: number;
  name: string;
  category: "Magang" | "Kerja";
  role: string;
  supervisor: string;
  attendance: string;
  document: string;
};

const participants: Participant[] = [
  {
    id: 1,
    name: "Amara Zoeya Putri",
    category: "Magang",
    role: "UI/UX Design",
    supervisor: "Raka Pratama",
    attendance: "Hadir 08:54 WIB",
    document: "Sertifikat Terkunci",
  },
  {
    id: 2,
    name: "Dimas Adi Nugroho",
    category: "Kerja",
    role: "Backend Developer",
    supervisor: "Kontrak 12 Bln",
    attendance: "Hadir 08:42 WIB",
    document: "Paklaring Terkunci",
  },
];

export default function AdminMonitoringPage() {
  const [dark, setDark] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [filter, setFilter] = useState<"Semua" | "Magang" | "Kerja">("Semua");
  const [selected, setSelected] = useState<Participant>(participants[0]);
  const [periodFinished, setPeriodFinished] = useState(false);
  const [signatureComplete, setSignatureComplete] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const savedTheme = localStorage.getItem("rumah-magang-theme");
    setDark(savedTheme === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("rumah-magang-theme", dark ? "dark" : "light");
  }, [dark]);

  const filteredParticipants = participants.filter(
    (participant) =>
      filter === "Semua" || participant.category === filter
  );

  function selectParticipant(participant: Participant) {
    setSelected(participant);
    setUnlocked(false);
    setPeriodFinished(false);
    setSignatureComplete(false);
    setNotice("");
  }

  function confirmDocuments() {
    if (!periodFinished || !signatureComplete) {
      setNotice(
        "Centang kedua persyaratan terlebih dahulu sebelum membuka akses dokumen."
      );
      return;
    }

    setUnlocked(true);
    setNotice(
      "Status dokumen berhasil diperbarui. Tampilan ini masih berupa simulasi frontend."
    );
  }

  const baseCard =
    "rounded-2xl border border-[#E3DAD3] bg-white shadow-sm dark:border-[#3D3833] dark:bg-[#24211E]";

  const mutedText = "text-[#635D59] dark:text-[#B1AAA4]";

  const dropdownClass =
    "absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-[#E3DAD3] bg-white py-2 shadow-lg dark:border-[#3D3833] dark:bg-[#24211E]";

  return (
    <div className="min-h-screen bg-[#F6ECE0] font-[Inter,sans-serif] text-[#302C28] transition-colors dark:bg-[#1A1816] dark:text-[#F5F0EB]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E3DAD3] bg-[#F6ECE0]/95 backdrop-blur dark:border-[#3D3833] dark:bg-[#1A1816]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/admin-beranda" className="flex shrink-0 items-center gap-2">
            <div className="relative h-10 w-10">
              <Image
                src="/images/logo-galeri-magang.png"
                alt="Logo Rumah Magang"
                fill
                className="object-contain"
              />
            </div>

            <span className="font-[Plus_Jakarta_Sans,sans-serif] text-base font-bold tracking-tight">
              Rumah Magang
            </span>

            <span className="hidden rounded-full bg-[#78845B] px-2.5 py-1 text-xs font-semibold text-white sm:inline-flex">
              Admin
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link
              href="/admin-beranda"
              className={`${mutedText} transition hover:text-[#A85F46]`}
            >
              Dashboard
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "seleksi" ? null : "seleksi"
                  )
                }
                aria-expanded={activeDropdown === "seleksi"}
                className={`${mutedText} flex items-center gap-1 transition hover:text-[#A85F46]`}
              >
                Seleksi
                <Chevron open={activeDropdown === "seleksi"} />
              </button>

              {activeDropdown === "seleksi" && (
                <div className={dropdownClass}>
                  <Link
                    href="/admin-verifikasi"
                    className="block px-4 py-2.5 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Verifikasi Berkas
                  </Link>
                  <Link
                    href="/admin-interview"
                    className="block px-4 py-2.5 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Interview & Kelulusan
                  </Link>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "pengelolaan"
                      ? null
                      : "pengelolaan"
                  )
                }
                aria-expanded={activeDropdown === "pengelolaan"}
                className="flex items-center gap-1 font-semibold text-[#A85F46] dark:text-[#D97B5E]"
              >
                Pengelolaan
                <Chevron open={activeDropdown === "pengelolaan"} />
              </button>

              {activeDropdown === "pengelolaan" && (
                <div className={dropdownClass}>
                  <Link
                    href="/admin-monitoring"
                    className="block bg-[#F2E8DC] px-4 py-2.5 text-sm font-semibold dark:bg-[#34302C]"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Absensi & Dokumen
                  </Link>
                  <Link
                    href="/loa-sertifikat"
                    className="block px-4 py-2.5 text-sm hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                    onClick={() => setActiveDropdown(null)}
                  >
                    Template LOA & Sertifikat
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/admin-lowongan"
              className={`${mutedText} transition hover:text-[#A85F46]`}
            >
              Lowongan
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDark((value) => !value)}
              aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3DAD3] bg-white transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>

            <div className="flex items-center gap-2 rounded-full border border-[#E3DAD3] bg-white px-2.5 py-1.5 dark:border-[#3D3833] dark:bg-[#24211E]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#A85F46] text-xs font-bold text-white">
                AD
              </span>
              <span className="hidden text-sm font-medium sm:inline">
                Admin HR
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-[Plus_Jakarta_Sans,sans-serif] text-2xl font-bold tracking-tight sm:text-3xl">
              Monitoring Absensi & Dokumen Akhir
            </h1>
            <p className={`mt-2 max-w-3xl text-sm leading-6 ${mutedText}`}>
              Verifikasi foto absensi peserta Magang & Karyawan Kerja, lalu
              konfirmasi penyelesaian serta TTD pimpinan untuk membuka
              Sertifikat / Paklaring.
            </p>
          </div>

          <span className="w-fit shrink-0 rounded-full border border-[#E3DAD3] bg-white px-3 py-1.5 text-xs font-semibold dark:border-[#3D3833] dark:bg-[#24211E]">
            24 Peserta Aktif
          </span>
        </section>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* DAFTAR PESERTA */}
          <aside className={`${baseCard} flex flex-col gap-5 p-5 lg:col-span-5`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-[Plus_Jakarta_Sans,sans-serif] text-xl font-bold">
                Peserta & Karyawan
              </h2>

              <div className="flex rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] p-1 dark:border-[#3D3833] dark:bg-[#2C2824]">
                {(["Semua", "Magang", "Kerja"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                      filter === item
                        ? "bg-[#A85F46] text-white"
                        : `${mutedText} hover:text-[#A85F46]`
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {filteredParticipants.map((participant) => {
                const isActive = selected.id === participant.id;

                return (
                  <button
                    key={participant.id}
                    type="button"
                    onClick={() => selectParticipant(participant)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
                      isActive
                        ? "border-[#A85F46] bg-[#F2E8DC] dark:bg-[#2C2824]"
                        : "border-[#E3DAD3] bg-[#F9F5F0] hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                    }`}
                  >
                    <span className="flex h-12 w-11 shrink-0 items-center justify-center rounded-lg bg-[#BA1A1A] text-white">
                      <UserIcon />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center justify-between gap-2">
                        <span className="truncate text-sm font-bold">
                          {participant.name}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                            participant.category === "Magang"
                              ? "bg-[#78845B] text-white"
                              : "bg-[#A85F46] text-white"
                          }`}
                        >
                          {participant.category}
                        </span>
                      </span>

                      <span className={`mt-1 block truncate text-xs ${mutedText}`}>
                        {participant.role} • {participant.supervisor}
                      </span>
                      <span className={`mt-1 block text-xs ${mutedText}`}>
                        {participant.attendance} • {participant.document}
                      </span>
                    </span>
                  </button>
                );
              })}

              {filteredParticipants.length === 0 && (
                <p className={`py-6 text-center text-sm ${mutedText}`}>
                  Tidak ada peserta dalam kategori ini.
                </p>
              )}
            </div>
          </aside>

          {/* DETAIL PESERTA */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* ABSENSI */}
            <section className={`${baseCard} flex flex-col gap-5 p-5 sm:p-7`}>
              <div className="flex flex-col justify-between gap-3 border-b border-[#E3DAD3] pb-4 dark:border-[#3D3833] sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-[Plus_Jakarta_Sans,sans-serif] text-xl font-bold">
                    Bukti Absensi Hari Ini
                  </h2>
                  <p className={`mt-1 text-xs leading-5 ${mutedText}`}>
                    {selected.name} • Rabu, 2 Des 2026 • 08:54 WIB (WFO)
                  </p>
                </div>

                <span className="w-fit rounded-full bg-[#78845B] px-3 py-1 text-xs font-semibold text-white">
                  Foto Valid
                </span>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E3DAD3] bg-[#F9F5F0] p-4 dark:border-[#3D3833] dark:bg-[#2C2824] sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#E3DAD3] bg-white text-[#A85F46] dark:border-[#3D3833] dark:bg-[#24211E]">
                    <CameraIcon />
                  </div>

                  <div>
                    <p className="text-sm font-bold">
                      selfie_wfo_02122026.jpg
                    </p>
                    <p className={`mt-1 text-xs ${mutedText}`}>
                      Kantor Trillium Surabaya • 18 Hari Hadir
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setNotice(
                      "Pratinjau foto belum tersedia karena file foto absensi belum dihubungkan."
                    )
                  }
                  className="w-fit rounded-lg border border-[#E3DAD3] bg-white px-4 py-2 text-sm font-semibold transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
                >
                  Lihat Foto
                </button>
              </div>
            </section>

            {/* KONFIRMASI DOKUMEN */}
            <section className={`${baseCard} flex flex-col gap-5 p-5 sm:p-7`}>
              <div className="flex flex-col justify-between gap-3 border-b border-[#E3DAD3] pb-4 dark:border-[#3D3833] sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-[Plus_Jakarta_Sans,sans-serif] text-xl font-bold">
                    Konfirmasi Dokumen Akhir
                  </h2>
                  <p className={`mt-1 max-w-xl text-xs leading-5 ${mutedText}`}>
                    Buka akses Sertifikat Magang / Paklaring setelah masa
                    selesai & TTD pimpinan dibubuhkan.
                  </p>
                </div>

                <span
                  className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    unlocked
                      ? "bg-[#78845B] text-white"
                      : "border border-[#E3DAD3] bg-[#F2E8DC] text-[#635D59] dark:border-[#3D3833] dark:bg-[#2C2824] dark:text-[#B1AAA4]"
                  }`}
                >
                  {unlocked ? "Terbuka & Siap Diunduh" : "Terkunci di User"}
                </span>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E3DAD3] bg-[#F9F5F0] p-4 dark:border-[#3D3833] dark:bg-[#2C2824]">
                <input
                  type="checkbox"
                  checked={periodFinished}
                  onChange={(event) => {
                    setPeriodFinished(event.target.checked);
                    setNotice("");
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-[#7C7671] text-[#A85F46] focus:ring-[#A85F46]"
                />
                <span className="text-sm leading-6">
                  Durasi magang / masa kontrak kerja telah selesai (14 Mar
                  2027)
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E3DAD3] bg-[#F9F5F0] p-4 dark:border-[#3D3833] dark:bg-[#2C2824]">
                <input
                  type="checkbox"
                  checked={signatureComplete}
                  onChange={(event) => {
                    setSignatureComplete(event.target.checked);
                    setNotice("");
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-[#7C7671] text-[#A85F46] focus:ring-[#A85F46]"
                />
                <span className="text-sm leading-6">
                  TTD pimpinan, stempel perusahaan, dan nomor surat resmi telah
                  dibubuhkan
                </span>
              </label>

              {notice && (
                <p
                  className={`rounded-lg px-4 py-3 text-sm ${
                    unlocked
                      ? "bg-[#E8EFE0] text-[#40522D] dark:bg-[#343F2B] dark:text-[#D6E6C4]"
                      : "bg-[#F8E8E3] text-[#904C34] dark:bg-[#3A2924] dark:text-[#F0B9A6]"
                  }`}
                  role="status"
                >
                  {notice}
                </p>
              )}

              <div className="flex justify-end border-t border-[#E3DAD3] pt-4 dark:border-[#3D3833]">
                <button
                  type="button"
                  onClick={confirmDocuments}
                  disabled={unlocked}
                  className="w-full rounded-lg bg-[#A85F46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#904C34] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {unlocked
                    ? "Akses Dokumen Telah Dibuka"
                    : "Konfirmasi & Buka Akses Dokumen"}
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      className="h-7 w-7"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg
      className="h-7 w-7"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}
