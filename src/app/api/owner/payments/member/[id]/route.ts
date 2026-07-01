import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Payment from "@/models/Payment";
import { requireAuth, authError } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    await connectDB();

    const payments = await Payment.find({
      memberId: id,
      messId: payload!.messId,
    })
      .sort({ paymentDate: -1 })
      .lean();

    return NextResponse.json({ success: true, data: payments });
  } catch (error) {
    console.error("Fetch payment history error:", error);
    return authError("Failed to fetch payment history", 500);
  }
}
