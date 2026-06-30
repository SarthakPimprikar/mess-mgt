import { NextRequest, NextResponse } from "next/server";
import { verifyJWT } from "@/utils/jwt";
import type { JWTPayload, UserRole, ApiResponse } from "@/types";

/**
 * Extract the JWT token from the request.
 * Supports: Authorization: Bearer <token>
 */
function extractToken(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  return null;
}

/**
 * Verify authentication and return the decoded payload.
 * Returns a NextResponse error if unauthenticated.
 */
export function authenticate(
  request: NextRequest
): JWTPayload | NextResponse<ApiResponse> {
  const token = extractToken(request);

  if (!token) {
    return NextResponse.json<ApiResponse>(
      { success: false, message: "Authentication required. Please log in." },
      { status: 401 }
    );
  }

  const payload = verifyJWT(token);

  if (!payload) {
    return NextResponse.json<ApiResponse>(
      { success: false, message: "Session expired. Please log in again." },
      { status: 401 }
    );
  }

  return payload;
}

/**
 * Check if the authenticated user has one of the allowed roles.
 * Must be called after `authenticate()`.
 */
export function authorize(
  payload: JWTPayload,
  allowedRoles: UserRole[]
): NextResponse<ApiResponse> | null {
  if (!allowedRoles.includes(payload.role)) {
    return NextResponse.json<ApiResponse>(
      { success: false, message: "You do not have permission for this action." },
      { status: 403 }
    );
  }
  return null;
}

/**
 * Helper: Authenticate + Authorize in one call.
 * Returns JWTPayload on success or NextResponse on failure.
 */
export function authenticateAndAuthorize(
  request: NextRequest,
  allowedRoles: UserRole[]
): JWTPayload | NextResponse<ApiResponse> {
  const result = authenticate(request);

  // If it's a NextResponse, authentication failed
  if (result instanceof NextResponse) {
    return result;
  }

  // Check authorization
  const authzError = authorize(result, allowedRoles);
  if (authzError) {
    return authzError;
  }

  return result;
}
