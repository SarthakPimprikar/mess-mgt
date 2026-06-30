import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { getAuthCookie, authError } from "@/lib/auth";
import { verifyJWT } from "@/utils/jwt";

export async function GET() {
  try {
    const token = await getAuthCookie();

    if (!token) {
      return authError("Not logged in", 401);
    }

    const payload = verifyJWT(token);
    if (!payload) {
      return authError("Session expired", 401);
    }

    await connectDB();

    const user = await User.findById(payload.userId).select("-password").lean();

    if (!user) {
      return authError("User not found", 404);
    }

    if (!user.isActive) {
      return authError("Account disabled", 403);
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        phone: user.phone,
        role: user.role,
        messId: user.messId?.toString(),
        isActive: user.isActive,
      },
    });
  } catch (error) {
    console.error("Auth check error:", error);
    return authError("Something went wrong", 500);
  }
}
