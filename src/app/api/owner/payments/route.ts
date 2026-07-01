import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Member from "@/models/Member";
import Payment from "@/models/Payment";
import { requireAuth, authError } from "@/lib/auth";
import { receivePaymentSchema } from "@/validations";

export async function GET(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    await connectDB();

    // 1. Get all active members
    const members = await Member.find({
      messId: payload!.messId,
      isActive: true,
    }).select("name phone mealPackage paymentType feeAmount monthlyFee").lean();

    // 2. Get all payments for this month to calculate paid amounts
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const payments = await Payment.aggregate([
      {
        $match: {
          messId: payload!.messId,
          paymentDate: { $gte: startOfMonth },
        },
      },
      {
        $group: {
          _id: "$memberId",
          totalPaid: { $sum: "$amount" },
        },
      },
    ]);

    const paymentMap = new Map();
    for (const p of payments) {
      paymentMap.set(p._id.toString(), p.totalPaid);
    }

    // 3. Map members with their payment stats
    const data = members.map((member: any) => {
      const feeAmount = member.feeAmount ?? member.monthlyFee ?? 0;
      const paidAmount = paymentMap.get(member._id.toString()) || 0;
      const pendingAmount = Math.max(0, feeAmount - paidAmount);
      
      let status = "pending";
      if (paidAmount >= feeAmount && feeAmount > 0) status = "paid";
      else if (paidAmount > 0) status = "partially_paid";

      return {
        _id: member._id,
        name: member.name,
        phone: member.phone,
        mealPackage: member.mealPackage || "both",
        paymentType: member.paymentType || member.planType || "monthly",
        feeAmount,
        paidAmount,
        pendingAmount,
        status,
      };
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Fetch payments error:", error);
    return authError("Failed to fetch payment data", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    const body = await request.json();
    const validation = receivePaymentSchema.safeParse(body);

    if (!validation.success) {
      return authError(validation.error.issues[0].message, 400);
    }

    const { memberId, amount, paymentMethod, notes } = validation.data;

    await connectDB();

    // Verify member belongs to mess
    const member = await Member.findOne({ _id: memberId, messId: payload!.messId });
    if (!member) {
      return authError("Member not found", 404);
    }

    const payment = await Payment.create({
      memberId,
      messId: payload!.messId,
      amount,
      paymentMethod,
      notes,
      receivedBy: payload!.userId,
      paymentDate: new Date(),
    });

    return NextResponse.json(
      { success: true, message: "Payment recorded successfully", data: payment },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Save payment error:", error);
    return authError(error.message || "Failed to record payment", 500);
  }
}
