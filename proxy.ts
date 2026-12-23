import { NextRequest, NextResponse } from "next/server";
import {
  homeForRole,
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/session";

const adminRoutes = [
  "/admin/beranda",
  "/admin/verifikasi",
  "/admin/monitoring",
  "/interview",
  "/konfirmasi-admin",
];

const userRoutes = [
  "/daftar-magang",
  "/daftar-kerja",
  "/dashboard-magang",
  "/beranda",
  "/absensi",
  "/profil",
  "/status-pendaftaran",
  "/kerja-absensi",
  "/kerja-status-pendaftaran",
  "/kerja-status-diterima",
  "/kerja-status-ditolak",
  "/magang-status-pendaftaran",
  "/profil-kerja",
];

const guestRoutes = [
  "/login",
  "/register",
  "/forgot-password",
  "/lupa-kata-sandi",
];

function matchesRoute(pathname: string, routes: string[]) {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);

  const isAdminRoute = matchesRoute(pathname, adminRoutes);
  const isUserRoute = matchesRoute(pathname, userRoutes);
  const isGuestRoute = matchesRoute(pathname, guestRoutes);

  if (isAdminRoute || isUserRoute) {
    if (!session) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }

    if (isAdminRoute && session.role !== "admin") {
      return NextResponse.redirect(
        new URL(homeForRole(session.role), request.url),
      );
    }

    if (isUserRoute && session.role !== "user") {
      return NextResponse.redirect(
        new URL(homeForRole(session.role), request.url),
      );
    }
  }

  if (isGuestRoute && session) {
    return NextResponse.redirect(
      new URL(homeForRole(session.role), request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
