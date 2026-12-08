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
