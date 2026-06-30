import jwt from "jsonwebtoken";
import type { JWTPayload } from "@/types";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error(
    "Please define the JWT_SECRET environment variable inside .env.local"
  );
}

/**
 * Generate a signed JWT token for a user.
 * Default expiry: 7 days.
 */
export function generateJWT(payload: JWTPayload, expiresIn = "7d"): string {
  return jwt.sign(payload, JWT_SECRET!, { expiresIn });
}

/**
 * Verify and decode a JWT token.
 * Returns the decoded payload or null if invalid/expired.
 */
export function verifyJWT(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET!) as JWTPayload;
    return decoded;
  } catch {
    return null;
  }
}
