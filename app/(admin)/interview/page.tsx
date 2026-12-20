
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Candidate = {
  id: string;
  name: string;
  type: "Kerja" | "Magang";
  position: string;
  number: string;
  status: string;
};

const initialCandidates: Candidate[] = [
  {
    id: "1",
    name: "Amara Zoeya Putri",
    type: "Kerja",
    position: "UI/UX Designer (Full-Time)",
    number: "#RK-2026-0418",
    status: "Selesai Interview",
  },
  {
    id: "2",
    name: "Raka Pratama Wijaya",
    type: "Magang",
    position: "Frontend Developer • S1 Informatika",
    number: "#RM-2026-0417",
    status: "Undangan Terkirim",
  },
  {
    id: "3",
    name: "Nadia Kusuma Dewi",
    type: "Magang",
    position: "Social Media & Content",
    number: "#RM-2026-0415",
    status: "Belum Dijadwalkan",
  },
];

const inputClass =
  "w-full rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-3 py-2.5 text-sm text-[#302C28] outline-none transition focus:border-[#A85F46] focus:ring-2 focus:ring-[#A85F46]/20 dark:border-[#3D3833] dark:bg-[#2C2824] dark:text-[#F5F0EB]";

const labelClass =
  "mb-1.5 block text-sm font-semibold text-[#302C28] dark:text-[#F5F0EB]";

function Chevron({ open = false }: { open?: boolean }) {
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

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

export default function AdminInterviewPage() {
  const [dark, setDark] = useState(true);
  const [themeReady, setThemeReady] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [filter, setFilter] = useState<"Semua" | "Magang" | "Kerja">("Semua");

  const [candidates, setCandidates] = useState(initialCandidates);
  const [selectedId, setSelectedId] = useState("1");

  const [interviewDate, setInterviewDate] = useState("2026-12-07");
  const [interviewTime, setInterviewTime] = useState("10.00 – 11.00 WIB");
  const [interviewLocation, setInterviewLocation] = useState(
    "Trillium Office & Residence, Lantai 2, Jl. Pemuda No. 108–116, Surabaya"
  );
  const [supervisor, setSupervisor] = useState("Raka Pratama, S.Ds.");
  const [duration, setDuration] = useState("12 Bulan (Kontrak Kerja PKWT)");
  const [document, setDocument] = useState(
    "Kontrak Kerja (PKWT) — #DOC-PKWT-0418"
  );

  const [notice, setNotice] = useState("");

  useEffect(() => {
  const savedTheme = window.localStorage.getItem("rumah-magang-theme");
  const isDark = savedTheme ? savedTheme === "dark" : true;

  setDark(isDark);
  setThemeReady(true);
}, []);

 useEffect(() => {
  if (!themeReady) return;

  const root = window.document.documentElement;

  if (!root || !root.classList) return;

  root.classList.toggle("dark", dark);

  window.localStorage.setItem(
    "rumah-magang-theme",
    dark ? "dark" : "light"
  );
}, [dark, themeReady]);

  const selectedCandidate =
    candidates.find((candidate) => candidate.id === selectedId) ??
    candidates[0];

  const filteredCandidates = candidates.filter((candidate) => {
    return filter === "Semua" || candidate.type === filter;
  });

  function updateStatus(status: string) {
    if (!selectedCandidate) return;

    setCandidates((current) =>
      current.map((candidate) =>
        candidate.id === selectedId
          ? { ...candidate, status }
          : candidate
      )
    );

    setNotice(
      `${selectedCandidate.name}: status berhasil diubah menjadi "${status}". Perubahan ini belum disimpan ke database.`
    );
  }

  function toggleMenu(menu: string) {
    setOpenMenu((current) => (current === menu ? null : menu));
  }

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
            <span className="font-bold tracking-tight">Rumah Magang</span>
            <span className="hidden rounded-full bg-[#78845B] px-2.5 py-1 text-xs font-semibold text-white sm:inline-flex">
              Admin
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link
              href="/admin"
              className="text-[#635D59] transition hover:text-[#A85F46] dark:text-[#B1AAA4]"
            >
              Dashboard
            </Link>

            <div className="relative">
              <button
                onClick={() => toggleMenu("seleksi")}
                className="flex items-center gap-1 font-semibold text-[#A85F46] dark:text-[#D97B5E]"
                aria-expanded={openMenu === "seleksi"}
              >
                Seleksi <Chevron open={openMenu === "seleksi"} />
              </button>

              {openMenu === "seleksi" && (
                <div className="absolute left-0 top-full mt-3 w-56 overflow-hidden rounded-xl border border-[#E3DAD3] bg-white py-2 shadow-xl dark:border-[#3D3833] dark:bg-[#24211E]">
                  <Link
                    href="/admin/verifikasi"
                    className="block px-4 py-2.5 hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                  >
                    Verifikasi Berkas
                  </Link>
                  <Link
                    href="/interview"
                    className="block bg-[#F2E8DC] px-4 py-2.5 font-semibold text-[#A85F46] dark:bg-[#34302C]"
                  >
                    Interview & Kelulusan
                  </Link>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => toggleMenu("pengelolaan")}
                className="flex items-center gap-1 text-[#635D59] transition hover:text-[#A85F46] dark:text-[#B1AAA4]"
                aria-expanded={openMenu === "pengelolaan"}
              >
                Pengelolaan <Chevron open={openMenu === "pengelolaan"} />
              </button>

              {openMenu === "pengelolaan" && (
                <div className="absolute left-0 top-full mt-3 w-60 overflow-hidden rounded-xl border border-[#E3DAD3] bg-white py-2 shadow-xl dark:border-[#3D3833] dark:bg-[#24211E]">
                  <Link
                    href="/admin/monitoring"
                    className="block px-4 py-2.5 hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                  >
                    Absensi & Dokumen
                  </Link>
                  <Link
                    href="/admin/dokumen"
                    className="block px-4 py-2.5 hover:bg-[#F2E8DC] dark:hover:bg-[#34302C]"
                  >
                    Template LOA & Sertifikat
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/admin/lowongan"
              className="text-[#635D59] transition hover:text-[#A85F46] dark:text-[#B1AAA4]"
            >
              Lowongan
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark((value) => !value)}
              aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              aria-pressed={dark}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3DAD3] bg-white transition hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#24211E] dark:hover:bg-[#34302C]"
            >
              {dark ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#E5C370]" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m14.14-14.14-1.41 1.41" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <div className="flex items-center gap-2 rounded-full border border-[#E3DAD3] bg-white px-2.5 py-1.5 dark:border-[#3D3833] dark:bg-[#24211E]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#A85F46] text-xs font-bold text-white dark:bg-[#D97B5E] dark:text-[#1A1816]">
                AD
              </span>
              <span className="hidden text-sm font-semibold sm:inline">
                Admin HR
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main
        onClick={() => openMenu && setOpenMenu(null)}
        className="relative"
      >
        <section className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
          {/* TITLE */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Seleksi Interview & Kelulusan
                </h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-[#635D59] dark:text-[#B1AAA4]">
                  Atur jadwal undangan interview, tetapkan pembimbing/atasan,
                  dan terbitkan status kelulusan untuk pendaftar Magang & Kerja.
                </p>
              </div>

              <span className="w-fit rounded-full border border-[#E3DAD3] bg-white px-3 py-1.5 text-xs font-semibold dark:border-[#3D3833] dark:bg-[#24211E]">
                8 Jadwal Interview Aktif
              </span>
            </div>

            {/* KPI */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E3DAD3] bg-white p-5 dark:border-[#3D3833] dark:bg-[#24211E]">
                <div>
                  <p className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
                    Siap Dijadwalkan
                  </p>
                  <p className="mt-1 text-2xl font-bold">5 Kandidat</p>
                </div>
                <span className="rounded-full bg-[#A85F46] px-3 py-1.5 text-xs font-semibold text-white">
                  Magang & Kerja
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E3DAD3] bg-white p-5 dark:border-[#3D3833] dark:bg-[#24211E]">
                <div>
                  <p className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
                    Selesai Interview
                  </p>
                  <p className="mt-1 text-2xl font-bold">3 Kandidat</p>
                </div>
                <span className="rounded-full border border-[#E3DAD3] bg-[#F2E8DC] px-3 py-1.5 text-xs font-semibold dark:border-[#3D3833] dark:bg-[#2C2824]">
                  Menunggu Hasil
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E3DAD3] bg-white p-5 dark:border-[#3D3833] dark:bg-[#24211E]">
                <div>
                  <p className="text-xs text-[#635D59] dark:text-[#B1AAA4]">
                    Resmi Diterima
                  </p>
                  <p className="mt-1 text-2xl font-bold">32 Peserta</p>
                </div>
                <span className="rounded-full bg-[#78845B] px-3 py-1.5 text-xs font-semibold text-white">
                  Lulus
                </span>
              </div>
            </div>
          </div>

          {/* WORKSPACE */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* CANDIDATE LIST */}
            <aside className="flex flex-col gap-5 rounded-xl border border-[#E3DAD3] bg-white p-5 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold">Kandidat Seleksi</h2>

                <div className="flex rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] p-1 dark:border-[#3D3833] dark:bg-[#2C2824]">
                  {(["Semua", "Magang", "Kerja"] as const).map((item) => (
                    <button
                      key={item}
                      onClick={() => setFilter(item)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                        filter === item
                          ? "bg-[#A85F46] text-white dark:bg-[#D97B5E] dark:text-[#1A1816]"
                          : "text-[#635D59] hover:text-[#A85F46] dark:text-[#B1AAA4]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {filteredCandidates.map((candidate) => {
                  const active = candidate.id === selectedId;

                  return (
                    <button
                      key={candidate.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(candidate.id);
                        setNotice("");
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
                        active
                          ? "border-[#A85F46] bg-[#F2E8DC] dark:border-[#D97B5E] dark:bg-[#2C2824]"
                          : "border-[#E3DAD3] bg-[#F9F5F0] hover:bg-[#F2E8DC] dark:border-[#3D3833] dark:bg-[#2C2824] dark:hover:bg-[#34302C]"
                      }`}
                    >
                      <span className="flex h-12 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#BA1A1A] text-white">
                        <UserIcon />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-bold">
                            {candidate.name}
                          </span>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              candidate.type === "Kerja"
                                ? "bg-[#A85F46] text-white"
                                : "bg-[#78845B] text-white"
                            }`}
                          >
                            {candidate.type}
                          </span>
                        </span>
                        <span className="mt-1 block truncate text-xs text-[#635D59] dark:text-[#B1AAA4]">
                          {candidate.position}
                        </span>
                        <span className="mt-1 block text-xs text-[#635D59] dark:text-[#B1AAA4]">
                          {candidate.number} • {candidate.status}
                        </span>
                      </span>
                    </button>
                  );
                })}

                {filteredCandidates.length === 0 && (
                  <p className="rounded-lg bg-[#F2E8DC] p-4 text-sm text-[#635D59] dark:bg-[#2C2824] dark:text-[#B1AAA4]">
                    Tidak ada kandidat pada kategori ini.
                  </p>
                )}
              </div>
            </aside>

            {/* INTERVIEW FORM */}
            <section className="flex flex-col gap-7 rounded-xl border border-[#E3DAD3] bg-white p-5 shadow-sm dark:border-[#3D3833] dark:bg-[#24211E] sm:p-7 lg:col-span-7">
              {/* SELECTED CANDIDATE */}
              <div className="flex flex-col justify-between gap-3 border-b border-[#E3DAD3] pb-5 dark:border-[#3D3833] sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold">
                    {selectedCandidate?.name ?? "Pilih Kandidat"}
                  </h2>
                  <p className="mt-1 text-xs text-[#635D59] dark:text-[#B1AAA4]">
                    {selectedCandidate?.number} • Jalur Daftar{" "}
                    {selectedCandidate?.type} (
                    {selectedCandidate?.position})
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1.5 text-xs font-bold ${
                    selectedCandidate?.status === "Lulus & Aktif"
                      ? "bg-[#78845B] text-white"
                      : selectedCandidate?.status === "Ditolak"
                        ? "bg-[#BA1A1A] text-white"
                        : "bg-[#A85F46] text-white"
                  }`}
                >
                  {selectedCandidate?.status}
                </span>
              </div>

              {notice && (
                <div
                  role="status"
                  className="rounded-lg border border-[#78845B]/40 bg-[#78845B]/10 p-3 text-sm text-[#52603B] dark:text-[#C4D49B]"
                >
                  {notice}
                </div>
              )}

              {/* INTERVIEW SCHEDULE */}
              <div className="flex flex-col gap-4">
                <h3 className="font-bold">Jadwal Undangan Interview</h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="tgl-interview" className={labelClass}>
                      Tanggal Interview
                    </label>
                    <input
                      id="tgl-interview"
                      type="date"
                      value={interviewDate}
                      onChange={(e) => setInterviewDate(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="jam-interview" className={labelClass}>
                      Jam Interview (WIB)
                    </label>
                    <input
                      id="jam-interview"
                      type="text"
                      value={interviewTime}
                      onChange={(e) => setInterviewTime(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="lokasi-interview" className={labelClass}>
                      Lokasi / Link Meeting
                    </label>
                    <input
                      id="lokasi-interview"
                      type="text"
                      value={interviewLocation}
                      onChange={(e) => setInterviewLocation(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* ACCEPTANCE */}
              <div className="flex flex-col gap-4 rounded-xl border border-[#E3DAD3] bg-[#F9F5F0] p-4 dark:border-[#3D3833] dark:bg-[#2C2824] sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold">
                    Penetapan Kelulusan & Penempatan
                  </h3>
                  <span className="rounded-full bg-[#78845B] px-2.5 py-1 text-[10px] font-bold text-white">
                    Otomatis ke Dashboard User
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="nama-pembimbing" className={labelClass}>
                      Pembimbing / Atasan
                    </label>
                    <input
                      id="nama-pembimbing"
                      type="text"
                      value={supervisor}
                      onChange={(e) => setSupervisor(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="durasi-program" className={labelClass}>
                      Durasi Magang / Masa Kontrak
                    </label>
                    <select
                      id="durasi-program"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className={inputClass}
                    >
                      <option>12 Bulan (Kontrak Kerja PKWT)</option>
                      <option>3 Bulan (Magang Bersertifikat)</option>
                      <option>6 Bulan (Magang Bersertifikat)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="dokumen-awal" className={labelClass}>
                      Terbitkan Dokumen Awal (Langsung Download di Dashboard)
                    </label>
                    <select
                      id="dokumen-awal"
                      value={document}
                      onChange={(e) => setDocument(e.target.value)}
                      className={inputClass}
                    >
                      <option>
                        Kontrak Kerja (PKWT) — #DOC-PKWT-0418
                      </option>
                      <option>LOA Magang — #DOC-LOA-0418</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="flex flex-col justify-between gap-3 border-t border-[#E3DAD3] pt-5 dark:border-[#3D3833] sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => updateStatus("Ditolak")}
                  className="rounded-lg bg-[#BA1A1A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#991515]"
                >
                  Tolak Kandidat
                </button>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => updateStatus("Undangan Terkirim")}
                    className="rounded-lg border border-[#E3DAD3] bg-[#F2E8DC] px-5 py-3 text-sm font-bold transition hover:bg-[#E9E1DB] dark:border-[#3D3833] dark:bg-[#34302C] dark:hover:bg-[#3D3833]"
                  >
                    Kirim Undangan
                  </button>

                  <button
                    type="button"
                    onClick={() => updateStatus("Lulus & Aktif")}
                    className="rounded-lg bg-[#A85F46] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#904C34] dark:bg-[#D97B5E] dark:text-[#1A1816] dark:hover:bg-[#EB9679]"
                  >
                    Lulus & Terbitkan
                  </button>
                </div>
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}
