import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { IUserDocument } from "@/types";

const COOKIE_NAME = "token";
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days in seconds

/**
 * Set the auth token as an httpOnly cookie.
 */
export async function setAuthCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  });
}

/**
 * Get the auth token from cookies.
 */
export async function getAuthCookie(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value;
}

/**
 * Clear the auth cookie (logout).
 */
export async function clearAuthCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

/**
 * Build a JSON response for auth endpoints.
 */
export function createAuthResponse(token: string, user: IUserDocument) {
  return {
    success: true,
    message: "Login successful",
    user: {
      id: user._id.toString(),
      name: user.name,
      phone: user.phone,
      role: user.role,
      messId: user.messId?.toString(),
    },
  };
}

/**
 * Get the redirect path for a given role after login.
 */
export function getHomeRouteForRole(role: string): string {
  switch (role) {
    case "superadmin":
      return "/superadmin/home";
    case "owner":
      return "/owner/home";
    default:
      return "/login";
  }
}

/**
 * Create a JSON error response.
 */
export function authError(message: string, status: number = 400) {
  return NextResponse.json(
    { success: false, message },
    { status }
  );
}

/**
 * Verify authentication and roles in API routes.
 */
export async function requireAuth(allowedRoles?: string[]) {
  const token = await getAuthCookie();
  if (!token) return { error: authError("Unauthorized", 401) };

  // Need to import verifyJWT at top of file, but since we are appending, 
  // I will just require it inline to avoid messing with imports here.
  const { verifyJWT } = require("@/utils/jwt");
  
  const payload = verifyJWT(token);
  if (!payload) return { error: authError("Session expired", 401) };

  if (allowedRoles && !allowedRoles.includes(payload.role)) {
    return { error: authError("Forbidden", 403) };
  }

  return { payload };
}

