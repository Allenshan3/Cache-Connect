import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/auth";

const middleware = async (request: NextRequest) => {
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

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/add-event/:path*",
    "/edit-item/:path*",
  ],
};

export default middleware;