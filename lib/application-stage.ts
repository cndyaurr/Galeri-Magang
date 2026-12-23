// Dipakai halaman Cek Status dan kartu status di dashboard agar isinya sama.
export type StageInput = {
  status: "pending" | "diterima" | "ditolak";
  interview_status: string | null;
};

export function formatDate(value: string) {
  return new Date(`${value}T00:00:00+07:00`).toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
  });
}

// Posisi peserta dalam 4 tahap, beserta penjelasannya.
export function describe(app: StageInput) {
  const interview = app.interview_status ?? "belum_dijadwalkan";
  if (app.status === "pending") return { step: 1, failed: false, title: "Berkas sedang diverifikasi", text: "Berkasmu sudah kami terima dan sedang diperiksa admin." };
  if (app.status === "ditolak") return { step: 1, failed: true, title: "Berkas belum dapat diterima", text: "Kamu bisa mengirim pendaftaran baru." };
  if (interview === "lulus") return { step: 4, failed: false, title: "Selamat, kamu lulus!", text: "Dashboard peserta sudah terbuka, termasuk absensi." };
  if (interview === "ditolak") return { step: 2, failed: true, title: "Belum lolos interview", text: "Terima kasih sudah mengikuti seleksi. Kamu bisa mendaftar lagi." };
  if (interview === "selesai") return { step: 3, failed: false, title: "Menunggu hasil interview", text: "Interview selesai. Hasilnya akan tampil di halaman ini." };
  if (interview === "undangan_terkirim") return { step: 2, failed: false, title: "Kamu diundang interview", text: "Berkasmu diterima. Hadir sesuai jadwal di bawah." };
  return { step: 2, failed: false, title: "Berkas diterima", text: "Admin sedang menyiapkan jadwal interview. Undangannya akan tampil di halaman ini." };
}
