"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import ParticipantHeader from "@/components/participant-header";
import { sendProfile } from "@/lib/profile-client";

type Application = {
  id: number;
  type: "magang" | "kerja";
  created_at: string;
  status: "pending" | "diterima" | "ditolak";
  documents: string[];
  [field: string]: string | number | string[] | null;
};

type Profile = {
  nama: string;
  email: string;
  applications: Application[];
  editableKey: string | null;
};

const card = "rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6";
const input = "w-full rounded-xl border border-[var(--border)] bg-[var(--surface-low)] px-4 py-3 text-sm";
const primary = "rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-bold text-white disabled:opacity-50";

const statusLabels = { pending: "Menunggu verifikasi", diterima: "Berkas diterima", ditolak: "Berkas ditolak" };

const documentLabels: Record<string, string> = {
  cv: "CV",
  ktp: "KTP",
  kk: "Kartu Keluarga",
  ijazah: "Ijazah",
  surat: "Surat Pengantar",
  proposal: "Proposal",
};

const personalFields = [
  ["nama", "Nama Lengkap"], ["nik", "NIK"], ["tanggalLahir", "Tanggal Lahir"],
  ["gender", "Jenis Kelamin"], ["telepon", "Nomor Telepon"], ["domisili", "Domisili"],
];

const programFields = {
  magang: [
    ["programStudi", "Pilihan Program Studi"], ["jurusan", "Jurusan"], ["institusi", "Universitas / Sekolah"],
    ["semester", "Semester"], ["tanggalMulai", "Mulai Magang"], ["tanggalSelesai", "Selesai Magang"],
    ["pembimbing", "Dosen / Guru Pembimbing"], ["teleponPembimbing", "Telepon Pembimbing"],
  ],
  kerja: [["lowongan", "Posisi Dilamar"], ["pendidikan", "Pendidikan"], ["usia", "Usia"]],
};

function display(field: string, value: Application[string]) {
  if (value === null || value === undefined || value === "") return "-";
  if (field.startsWith("tanggal")) {
    return new Date(`${value}T00:00:00+07:00`).toLocaleDateString("id-ID", {
      day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
    });
  }
  return String(value);
}

function Fields({ application, fields }: { application: Application; fields: string[][] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {fields.map(([field, label]) => (
        <div key={field} className="min-w-0">
          <dt className="text-xs text-[var(--muted)]">{label}</dt>
          <dd className="mt-1 break-words text-sm font-semibold">{display(field, application[field])}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ProfilPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState("");
  const [selectedKey, setSelectedKey] = useState("");
  const [editing, setEditing] = useState(false);
  const [contactMessage, setContactMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/profile", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setProfile(data);
    } catch {
      setError("Gagal memuat profil. Muat ulang halaman.");
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const keyOf = (item: Application) => `${item.type}:${item.id}`;
  const applications = profile?.applications ?? [];
  const selected =
    applications.find((item) => keyOf(item) === (selectedKey || profile?.editableKey)) ?? applications[0];
  const canEdit = selected && keyOf(selected) === profile?.editableKey;
  const fileUrl = (field: string) =>
    `/api/application-file?type=${selected?.type}&id=${selected?.id}&field=${field}`;

  async function saveContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await sendProfile("PATCH", Object.fromEntries(new FormData(event.currentTarget)));
    setContactMessage(result.message);
    if (result.ok) {
      setEditing(false);
      await load();
    }
  }

  async function savePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("newPassword") !== data.get("confirmPassword")) {
      setPasswordMessage("Konfirmasi kata sandi baru tidak cocok.");
      return;
    }
    const result = await sendProfile("POST", Object.fromEntries(data));
    setPasswordMessage(result.message);
    if (result.ok) form.reset();
  }

  return (
    <div className="admin-theme min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <ParticipantHeader />
      <main className="mx-auto max-w-3xl space-y-5 px-4 py-8">
        <div>
          <h1 className="text-2xl font-bold">Profil Saya</h1>
          {profile && <p className="mt-1 text-sm text-[var(--muted)]">{profile.nama} • {profile.email}</p>}
        </div>

        {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {!profile && !error && <p className="text-sm text-[var(--muted)]">Memuat profil...</p>}

        {profile && !selected && (
          <section className={`${card} space-y-4`}>
            <p className="text-sm text-[var(--muted)]">Belum ada data. Data muncul di sini setelah kamu mengirim pendaftaran.</p>
            <Link href="/beranda" className={`inline-block ${primary}`}>Ke Beranda</Link>
          </section>
        )}

        {selected && (
          <>
            {applications.length > 1 && (
              <label className="block text-sm font-semibold">
                Pilih pendaftaran
                <select className={`${input} mt-2`} value={keyOf(selected)} onChange={(e) => { setSelectedKey(e.target.value); setEditing(false); setContactMessage(""); }}>
                  {applications.map((item) => (
                    <option key={keyOf(item)} value={keyOf(item)}>
                      {item.type === "magang" ? "Magang" : "Kerja"} • {String(item.programStudi ?? item.lowongan)} • {new Date(item.created_at).toLocaleDateString("id-ID")}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <section className={`${card} flex items-center gap-4`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={fileUrl("photo")} alt="Foto pendaftaran" className="h-28 w-20 shrink-0 rounded-xl border border-[var(--border)] object-cover" />
              <div className="min-w-0">
                <p className="break-words text-lg font-bold">{display("nama", selected.nama)}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">Pendaftaran {selected.type} • dikirim {new Date(selected.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</p>
                <p className="mt-1 text-sm font-semibold text-[var(--primary)]">{statusLabels[selected.status]}</p>
              </div>
            </section>

            <section className={`${card} space-y-4`}>
              <h2 className="text-lg font-bold">Data Diri</h2>
              <Fields application={selected} fields={personalFields} />
            </section>

            <section className={`${card} space-y-4`}>
              <h2 className="text-lg font-bold">Data {selected.type === "magang" ? "Magang" : "Lamaran Kerja"}</h2>
              <Fields application={selected} fields={programFields[selected.type]} />
            </section>

            <section className={`${card} space-y-3`}>
              <h2 className="text-lg font-bold">Berkas yang Diunggah</h2>
              <ul className="space-y-2">
                {selected.documents.map((field) => (
                  <li key={field} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] p-3 text-sm">
                    <span className="font-semibold">{documentLabels[field] ?? field}</span>
                    <a href={fileUrl(field)} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--primary)]">Lihat ↗</a>
                  </li>
                ))}
              </ul>
            </section>

            {canEdit && (
              <section className={`${card} space-y-4`}>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-bold">Ubah Kontak</h2>
                  <button type="button" className="text-sm font-bold text-[var(--primary)]" onClick={() => { setEditing(!editing); setContactMessage(""); }}>
                    {editing ? "Batal" : "Ubah"}
                  </button>
                </div>
                <p className="text-sm text-[var(--muted)]">Hanya kontak yang bisa diubah. Data lain sudah dipakai untuk verifikasi.</p>
                {editing && (
                  <form key={keyOf(selected)} onSubmit={saveContact} className="space-y-3">
                    {[["telepon", "Nomor Telepon"], ["domisili", "Domisili"],
                      ...(selected.type === "magang" ? [["pembimbing", "Pembimbing"], ["teleponPembimbing", "Telepon Pembimbing"]] : []),
                    ].map(([field, label]) => (
                      <label key={field} className="block text-sm font-semibold">
                        {label}
                        <input name={field} defaultValue={String(selected[field] ?? "")} className={`${input} mt-2`} />
                      </label>
                    ))}
                    <button className={primary}>Simpan</button>
                  </form>
                )}
                {contactMessage && <p role="status" className="text-sm font-semibold">{contactMessage}</p>}
              </section>
            )}
          </>
        )}

        <details className={card}>
          <summary className="cursor-pointer text-lg font-bold">Ganti Kata Sandi</summary>
          <form onSubmit={savePassword} className="mt-4 space-y-3">
            {[["currentPassword", "Kata sandi saat ini"], ["newPassword", "Kata sandi baru"], ["confirmPassword", "Ulangi kata sandi baru"]].map(([field, label]) => (
              <label key={field} className="block text-sm font-semibold">
                {label}
                <input type="password" name={field} required minLength={field === "currentPassword" ? undefined : 8} className={`${input} mt-2`} />
              </label>
            ))}
            <button className={primary}>Simpan Kata Sandi</button>
            {passwordMessage && <p role="status" className="text-sm font-semibold">{passwordMessage}</p>}
          </form>
        </details>
      </main>
    </div>
  );
}
