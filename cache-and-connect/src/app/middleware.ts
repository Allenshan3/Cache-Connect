import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "../../auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = await auth();
  const isAuthenticated = !!session?.user;

  const publicPaths = [
    "/",
    "/Unauthenticated",
    "/Sign_In",
    "/Sign_Up",
  ];
    if (!isAuthenticated && !publicPaths.includes(pathname)) {
        return NextResponse.redirect(new URL("/", request.url));
    }
    console.log("hello");
    // Protect mutation operations on items API
  if (pathname.startsWith("/api/items")) {
    const method = request.method.toUpperCase();
    const isReadOnly = method === "GET" || method === "HEAD" || method === "OPTIONS";
    if (isReadOnly) {
      return NextResponse.next();
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/add-event/:path*",
    "/edit-item/:path*",
    "/api/items/:path*",
  ],
};