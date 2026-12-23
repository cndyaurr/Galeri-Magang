"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { participantLinks, useParticipantStage } from "@/components/participant-header";

const PARTICIPANT_PATHS = [
  "/beranda", "/daftar-magang", "/daftar-kerja", "/status-pendaftaran",
  "/absensi", "/kerja-absensi", "/profil",
];

// Menu bawah khusus HP; di layar lebar menu atas yang dipakai.
export function ParticipantMobileNav() {
  const pathname = usePathname();
  const visible = PARTICIPANT_PATHS.includes(pathname);
  const stage = useParticipantStage(visible);

  if (!visible || !stage) return null;

  return (
    <>
      <div aria-hidden className="h-20 md:hidden" />
      <nav
        aria-label="Menu peserta"
        className="fixed inset-x-0 bottom-0 z-50 flex border-t border-[#E3DAD3] bg-white pb-[env(safe-area-inset-bottom)] md:hidden dark:border-[#3D3833] dark:bg-[#24211E]"
      >
        {participantLinks(stage).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            className="flex-1 py-4 text-center text-xs font-semibold text-[#635D59] aria-[current=page]:text-[#A85F46] dark:text-[#B1AAA4] dark:aria-[current=page]:text-[#D97B5E]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
