"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const THEME_KEY = "rumah-magang-theme";

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

type Stage = { active: boolean; canApply: boolean; type: "magang" | "kerja" } | null;

export function participantLinks(stage: Stage) {
  if (!stage) return [];
  const apply = stage.canApply
    ? [
        { href: "/daftar-magang", label: "Daftar Magang" },
        { href: "/daftar-kerja", label: "Daftar Kerja" },
      ]
    : [];
  if (stage.active) {
    return [
      { href: stage.type === "kerja" ? "/kerja-absensi" : "/absensi", label: "Absensi" },
      { href: "/profil", label: "Profil" },
      ...apply,
      { href: "/status-pendaftaran", label: "Status" },
    ];
  }
  return [
    { href: "/beranda", label: "Beranda" },
    ...apply,
    { href: "/status-pendaftaran", label: "Cek Status" },
    { href: "/profil", label: "Profil" },
  ];
}

export function useParticipantStage(enabled = true) {
  const [stage, setStage] = useState<Stage>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!enabled) return;
    fetch("/api/applications/status", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data) return;
        setStage({
          active: data.active,
          canApply: data.canApply,
          type: data.dashboard?.application_type ?? "magang",
        });
      })
      .catch(() => undefined);
  }, [enabled, pathname]);

  return stage;
}

export default function ParticipantHeader() {
  const pathname = usePathname();
  const stage = useParticipantStage();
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
    const response = await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    if (response?.ok) window.location.assign("/login");
    else window.alert("Gagal keluar. Coba lagi.");
  }

  const button =
    "rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm font-semibold";

  return (
    <header className="admin-theme sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href={stage?.active ? participantLinks(stage)[0].href : "/beranda"} className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-galeri-magang.png" alt="" className="h-10 w-10 object-contain" />
          <span className="font-bold">Rumah Magang</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {participantLinks(stage).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="text-sm font-semibold text-[var(--muted)] aria-[current=page]:text-[var(--primary)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} className={button} aria-label={dark ? "Mode terang" : "Mode gelap"}>
            {dark ? "☀" : "☾"}
          </button>
          <button type="button" onClick={logout} className={button}>Keluar</button>
        </div>
      </div>
    </header>
  );
}
