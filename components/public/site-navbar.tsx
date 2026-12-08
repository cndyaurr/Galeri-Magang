/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
"use client";

import { useState, useSyncExternalStore } from "react";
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

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("gm-theme", dark ? "dark" : "light");
  } catch {}
}

export function SiteNavbar() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="original-header">
      <div className="original-navbar">
        <a href="/" className="original-brand">
          <img
            src="/images/logo-galeri-magang.png"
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
          <button
            type="button"
            className="original-theme-button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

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
