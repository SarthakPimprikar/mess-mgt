import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Mess from "@/models/Mess";
import User from "@/models/User";
import { requireAuth, authError } from "@/lib/auth";

export async function GET() {
  try {
    const { error } = await requireAuth(["superadmin"]);
    if (error) return error;

    await connectDB();

    const [totalMesses, totalOwners] = await Promise.all([
      Mess.countDocuments(),
      User.countDocuments({ role: "owner" }),
    ]);

    // Member model is not implemented yet
    const totalMembers = 0;

    return NextResponse.json({
      success: true,
      data: {
        totalMesses,
        totalOwners,
        totalMembers,
      },
    });
  } catch (error) {
    console.error("Dashboard API error:", error);
    return authError("Failed to fetch dashboard data", 500);
  }
}
