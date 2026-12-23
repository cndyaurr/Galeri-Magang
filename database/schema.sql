-- Impor lewat phpMyAdmin: tab "Import" -> pilih file ini.
CREATE DATABASE IF NOT EXISTS galeri_magang
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE galeri_magang;

CREATE TABLE IF NOT EXISTS users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name     VARCHAR(100) NOT NULL,
  email         VARCHAR(191) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);


-- Membuat akun admin: daftar lewat /register, lalu jalankan
-- UPDATE users SET role = 'admin' WHERE email = 'email-admin@contoh.com';

CREATE TABLE IF NOT EXISTS internship_applications (
  id                 INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id            INT UNSIGNED NOT NULL,
  nama               VARCHAR(100) NOT NULL,
  nik                CHAR(16) NOT NULL,
  tanggal_lahir      DATE NOT NULL,
  jurusan            VARCHAR(150) NOT NULL,
  asal_instansi      VARCHAR(150) NOT NULL,
  jenis_kelamin      VARCHAR(30) NOT NULL,
  semester           VARCHAR(30) NOT NULL,
  domisili           TEXT NOT NULL,
  telepon            VARCHAR(30) NOT NULL,
  pembimbing         VARCHAR(100) NULL,
  telepon_pembimbing VARCHAR(30) NULL,
  mulai_magang       DATE NOT NULL,
  selesai_magang     DATE NOT NULL,
  program_studi      VARCHAR(100) NOT NULL,
  photo_path         VARCHAR(255) NOT NULL,
  documents          JSON NOT NULL,
  status             ENUM('pending','diterima','ditolak') NOT NULL DEFAULT 'pending',
  created_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS job_applications (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id        INT UNSIGNED NOT NULL,
  nama           VARCHAR(100) NOT NULL,
  nik            CHAR(16) NOT NULL,
  tanggal_lahir  DATE NOT NULL,
  posisi_dilamar VARCHAR(150) NOT NULL,
  pendidikan     VARCHAR(100) NOT NULL,
  jenis_kelamin  VARCHAR(30) NOT NULL,
  usia           TINYINT UNSIGNED NOT NULL,
  domisili       TEXT NOT NULL,
  telepon        VARCHAR(30) NOT NULL,
  photo_path     VARCHAR(255) NOT NULL,
  documents      JSON NOT NULL,
  status         ENUM('pending','diterima','ditolak') NOT NULL DEFAULT 'pending',
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS interviews (
  id                 INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  application_type   ENUM('magang','kerja') NOT NULL,
  application_id     INT UNSIGNED NOT NULL,
  interview_date     DATE NULL,
  interview_time     VARCHAR(50) NULL,
  interview_location TEXT NULL,
  supervisor         VARCHAR(150) NULL,
  duration           VARCHAR(150) NULL,
  initial_document   VARCHAR(150) NULL,
  status             ENUM('belum_dijadwalkan','undangan_terkirim','selesai','lulus','ditolak')
                     NOT NULL DEFAULT 'belum_dijadwalkan',
  UNIQUE KEY uq_interview (application_type, application_id)
);

CREATE TABLE IF NOT EXISTS attendances (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id          INT UNSIGNED NOT NULL,
  application_type ENUM('magang','kerja') NOT NULL,
  application_id   INT UNSIGNED NOT NULL,
  attendance_type  ENUM('check_in','check_out','izin_sakit') NOT NULL,
  attendance_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  location         VARCHAR(255) NOT NULL,
  note             TEXT NULL,
  photo_path       VARCHAR(255) NULL,
  status           ENUM('hadir','izin') NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Konfirmasi dokumen akhir (sertifikat / paklaring) oleh admin.
CREATE TABLE IF NOT EXISTS final_documents (
  application_type ENUM('magang','kerja') NOT NULL,
  application_id   INT UNSIGNED NOT NULL,
  unlocked_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (application_type, application_id)
);
