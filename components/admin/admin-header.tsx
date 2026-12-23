"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const THEME_KEY = "rumah-magang-theme";

const links = [
  { href: "/admin/beranda", label: "Dashboard" },
  { href: "/admin/verifikasi", label: "Verifikasi Berkas" },
  { href: "/interview", label: "Interview & Kelulusan" },
  { href: "/admin/monitoring", label: "Absensi & Dokumen" },
];

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export default function AdminHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );

  useEffect(() => {
    try {
      document.documentElement.classList.toggle("dark", localStorage.getItem(THEME_KEY) === "dark");
    } catch {}
  }, []);

  function toggleTheme() {
    document.documentElement.classList.toggle("dark", !dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? "light" : "dark");
    } catch {}
  }

  async function logout() {
    setLoggingOut(true);
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error();
      window.location.href = "/login";
    } catch {
      setLoggingOut(false);
      window.alert("Gagal keluar. Coba lagi.");
    }
  }

  const navLinks = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setMenuOpen(false)}
      aria-current={pathname === link.href ? "page" : undefined}
      className={`text-sm font-semibold transition hover:text-[var(--primary)] ${
        pathname === link.href ? "text-[var(--primary)]" : "text-[var(--muted)]"
      }`}
    >
      {link.label}
    </Link>
  ));

  const button =
    "rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm font-semibold hover:border-[var(--primary)]";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/admin/beranda" className="flex shrink-0 items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-galeri-magang.png" alt="" className="h-10 w-10 object-contain" />
          <span className="hidden font-bold sm:inline">Rumah Magang</span>
          <span className="rounded-full bg-[var(--secondary)] px-2.5 py-1 text-xs font-semibold text-white">Admin</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">{navLinks}</nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} className={button} aria-label={dark ? "Mode terang" : "Mode gelap"}>
            {dark ? "☀" : "☾"}
          </button>
          <button type="button" onClick={logout} disabled={loggingOut} className={button}>
            {loggingOut ? "Keluar..." : "Keluar"}
          </button>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Menu" className={`${button} lg:hidden`}>
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t border-[var(--border)] px-4 py-4 lg:hidden">{navLinks}</nav>
      )}
    </header>
  );
}
