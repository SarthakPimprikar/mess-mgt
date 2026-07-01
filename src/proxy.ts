import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Routes that don't require authentication
const PUBLIC_ROUTES = ["/login", "/api/auth/login", "/api/dev/seed-demo-data"];

// Role-based route prefixes
const ROLE_ROUTES: Record<string, string> = {
  superadmin: "/superadmin",
  owner: "/owner",
};

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not set");
  }
  return new TextEncoder().encode(secret);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public assets & Next.js internals
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Allow public API routes and pages
  if (PUBLIC_ROUTES.some((route) => pathname.startsWith(route))) {
    // If logged in and visiting /login, redirect to their home
    const token = request.cookies.get("token")?.value;
    if (token && pathname === "/login") {
      try {
        const { payload } = await jwtVerify(token, getJwtSecret());
        const role = payload.role as string;
        const homeRoute = ROLE_ROUTES[role] ? `${ROLE_ROUTES[role]}/home` : "/login";
        return NextResponse.redirect(new URL(homeRoute, request.url));
      } catch {
        // Token invalid, let them see login
        const response = NextResponse.next();
        response.cookies.delete("token");
        return response;
      }
    }
    return NextResponse.next();
  }

  // ─── Protected Routes ──────────────────────────────────────────────────

  const token = request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    const role = payload.role as string;

    // Check role-based access
    for (const [allowedRole, prefix] of Object.entries(ROLE_ROUTES)) {
      if (pathname.startsWith(prefix) && role !== allowedRole) {
        // Unauthorized role → redirect to their own home
        const correctHome = ROLE_ROUTES[role]
          ? `${ROLE_ROUTES[role]}/home`
          : "/login";
        return NextResponse.redirect(new URL(correctHome, request.url));
      }
    }

    // Root "/" → redirect to role home
    if (pathname === "/") {
      const homeRoute = ROLE_ROUTES[role] ? `${ROLE_ROUTES[role]}/home` : "/login";
      return NextResponse.redirect(new URL(homeRoute, request.url));
    }

    // Attach user info to request headers for downstream use
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", payload.userId as string);
    requestHeaders.set("x-user-role", role);
    if (payload.messId) {
      requestHeaders.set("x-mess-id", payload.messId as string);
    }

    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  } catch {
    // Token expired or invalid
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("token");
    return response;
  }
}

export const config = {
  matcher: [
    /*
     * Match all paths except static files and images.
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
