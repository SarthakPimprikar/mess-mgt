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
export function generateJWT(payload: JWTPayload, expiresIn: string = "7d"): string {
  const options: jwt.SignOptions = { expiresIn: expiresIn as unknown as number };
  return jwt.sign(payload as object, JWT_SECRET!, options);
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
