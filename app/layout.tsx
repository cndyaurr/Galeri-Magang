
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import { Suspense } from "react";
import { ParticipantMobileNav } from "@/components/participant-mobile-nav";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Galeri Magang | PT Equityworld Futures",
    template: "%s | Galeri Magang",
  },
  description:
    "Platform Galeri Magang PT Equityworld Futures. Temukan program magang, pengalaman peserta, dan peluang karier.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("gm-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <TooltipProvider>
          {children}
          <Suspense fallback={null}>
            <ParticipantMobileNav />
          </Suspense>
        </TooltipProvider>
      </body>
    </html>
  );
}
