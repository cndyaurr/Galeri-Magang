"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const PARTICIPANT_PATHS = [
  "/beranda", "/daftar-magang", "/daftar-kerja", "/status-pendaftaran",
  "/absensi", "/kerja-absensi", "/profil", "/profil-kerja", "/dashboard-magang",
];

// Menu bawah khusus HP; di layar lebar menu atas tetap dipakai.
export function ParticipantMobileNav() {
  const pathname = usePathname();
  const [isJob, setIsJob] = useState(false);
  const visible = PARTICIPANT_PATHS.includes(pathname);

  useEffect(() => {
    if (!visible) return;
    fetch("/api/applications/status", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => setIsJob(data?.application?.application_type === "kerja"))
      .catch(() => undefined);
  }, [visible]);

  if (!visible) return null;

  const items = [
    { href: "/beranda", label: "Beranda" },
    { href: "/status-pendaftaran", label: "Status" },
    { href: isJob ? "/kerja-absensi" : "/absensi", label: "Absensi" },
    { href: isJob ? "/profil-kerja" : "/profil", label: "Profil" },
  ];

  return (
    <>
      <div aria-hidden className="h-20 md:hidden" />
      <nav
        aria-label="Menu peserta"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-[#E3DAD3] bg-white pb-[env(safe-area-inset-bottom)] md:hidden dark:border-[#3D3833] dark:bg-[#24211E]"
      >
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            className="py-4 text-center text-xs font-semibold text-[#635D59] aria-[current=page]:text-[#A85F46] dark:text-[#B1AAA4] dark:aria-[current=page]:text-[#D97B5E]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
