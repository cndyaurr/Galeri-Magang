/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X } from "lucide-react";

const links = [
  ["/", "Beranda"],
  ["/tentang", "Tentang"],
  ["/program", "Program"],
  ["/lowongan", "Lowongan"],
  ["/event", "Event"],
  ["/faq", "FAQ"],
];

export function SiteNavbar({
  dark = false,
  setDark,
}: {
  dark?: boolean;
  setDark?: (value: boolean) => void;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="original-header">
      <div className="original-navbar">
        <a href="/" className="original-brand">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrD1qLo0_NVFjoMTmAsuN8_aWKO2ZzeHruUILzC87J8ouociFiTOp9rrlplKXE2aT19FzvnwjppR7pDB-sPDDrNbC7HY4ySDAKAQpPzWbzsSbD9P-Kc7Af8ERKjvkwUCKln4pLoTKAJZhWmdLKKRi7oP1-Vg9nZqW_A_UoZPFhfpE-UV9oJ63E4BLxxUsOnuIEqBffOzk6tQSHXXAhYuoQEnJgg_Ert9LUubCwmnJlQHLxtjiBuspsbb53j2"
            alt="Logo Galeri Magang"
          />
          <span>
            <strong>GALERI MAGANG</strong>
            <small>PT EQUITYWORLD FUTURES</small>
          </span>
        </a>

        <nav className={`original-menu ${menuOpen ? "menu-open" : ""}`}>
          {links.map(([href, label]) => (
            <a key={href} href={href} className={pathname === href ? "menu-active" : undefined}>
              {label}
            </a>
          ))}
        </nav>

        <div className="original-account">
          {setDark && (
          <button
            type="button"
            className="original-theme-button"
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          )}

          <a href="/login" className="original-login">Masuk</a>
          <a href="/register" className="original-register">Daftar</a>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Buka menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
