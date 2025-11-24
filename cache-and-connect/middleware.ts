import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "./auth";
import { get } from "http";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // const session = await auth();
  // const isAuthenticated = !!session?.user;
  const token = await getToken({ req: request});
  const isAuthenticated = !!token;

  const publicPaths = new Set<string>([
    "/",
    "/Unauthenticated",
    "/Sign_In",
    "/Sign_Up",
  ]);

  // Allow public pages
  if (publicPaths.has(pathname)) {
    return NextResponse.next();
  }

  // Protect mutation operations on items API
  if (pathname.startsWith("/api/items")) {
    const method = request.method.toUpperCase();
    const isReadOnly = method === "GET" || method === "HEAD" || method === "OPTIONS";
    if (isReadOnly) {
      return NextResponse.next();
    }

    if (!isAuthenticated) {
      const url = new URL("/Sign_In", request.url);
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }

    return NextResponse.next();
  }

  // Protect add-event page
  if (pathname === "/add-event") {
    if (!isAuthenticated) {
      const url = new URL("/Sign_In", request.url);
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/add-event",
    "/api/items/:path*",
  ],
};