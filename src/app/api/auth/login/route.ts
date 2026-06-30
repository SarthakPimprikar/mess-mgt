import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { loginSchema } from "@/validations";
import { generateJWT } from "@/utils/jwt";
import { comparePassword } from "@/utils/password";
import { setAuthCookie, createAuthResponse, authError } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input with Zod
    const result = loginSchema.safeParse(body);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      const firstError =
        Object.values(errors).flat()[0] || "Please check your input";
      return authError(firstError);
    }

    const { phone, password } = result.data;

    // Connect to database
    await connectDB();

    // Find user by phone, explicitly select password
    const user = await User.findOne({ phone }).select("+password");

    if (!user) {
      return authError("Phone number not found. Contact your admin.", 401);
    }

    if (!user.isActive) {
      return authError("Your account is disabled. Contact your admin.", 403);
    }

    // Compare passwords
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return authError("Incorrect password. Please try again.", 401);
    }

    // Generate JWT
    const token = generateJWT({
      userId: user._id.toString(),
      role: user.role,
      messId: user.messId?.toString(),
    });

    // Set httpOnly cookie
    await setAuthCookie(token);

    // Return success response
    return NextResponse.json(createAuthResponse(token, user));
  } catch (error) {
    console.error("Login error:", error);
    return authError("Something went wrong. Please try again.", 500);
  }
}
