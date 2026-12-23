import { NextRequest, NextResponse } from "next/server";
import {
  homeForRole,
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/session";
import {
  dashboardFor,
  getParticipantState,
} from "@/lib/participant";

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

// Halaman untuk yang belum diterima, dan halaman khusus peserta aktif.
const applyRoutes = ["/daftar-magang", "/daftar-kerja"];
const dashboardRoutes: Record<string, string> = {
  "/dashboard-magang": "",
  "/absensi": "magang",
  "/kerja-absensi": "kerja",
};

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

  const isDashboard = pathname in dashboardRoutes;

  const isApplyRoute = applyRoutes.includes(pathname);

  if (session?.role === "user" && (isDashboard || isApplyRoute || pathname === "/beranda")) {
    const state = await getParticipantState(Number(session.sub)).catch((error) => {
      console.error("PROXY PARTICIPANT ERROR:", error);
      return null;
    });
    const type = state?.accepted?.application_type;
    let target: string | null = null;

    if (isApplyRoute) {
      // Form hanya terbuka jika boleh mendaftar.
      if (state && !state.canApply) {
        target = state.processing || !type ? "/status-pendaftaran" : dashboardFor(type);
      }
    } else if (isDashboard) {
      if (!type) {
        target = "/status-pendaftaran";
      } else if (dashboardRoutes[pathname] !== type) {
        target = dashboardFor(type);
      }
    } else if (type) {
      target = dashboardFor(type);
    }

    if (target && target !== pathname) {
      return NextResponse.redirect(new URL(target, request.url));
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
