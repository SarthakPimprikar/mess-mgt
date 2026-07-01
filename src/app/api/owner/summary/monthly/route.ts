import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Member from "@/models/Member";
import Payment from "@/models/Payment";
import ExtraMeal from "@/models/ExtraMeal";
import Attendance from "@/models/Attendance";
import { requireAuth, authError } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    await connectDB();
    const messId = payload!.messId;

    const { searchParams } = new URL(request.url);
    const month = parseInt(searchParams.get("month") || (new Date().getMonth() + 1).toString());
    const year = parseInt(searchParams.get("year") || new Date().getFullYear().toString());

    // Month is 1-indexed for query
    const startOfMonth = new Date(year, month - 1, 1);
    const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);

    // 1. Current Members (Active)
    const activeMembers = await Member.find({ messId, isActive: true }).select("_id feeAmount monthlyFee").lean();
    const currentMembers = activeMembers.length;

    // 2. Attendance Summary
    const attendance = await Attendance.aggregate([
      {
        $match: {
          messId,
          date: { $gte: startOfMonth.toISOString().split("T")[0], $lte: endOfMonth.toISOString().split("T")[0] },
          present: true,
        },
      },
      {
        $group: {
          _id: "$mealType",
          count: { $sum: 1 },
        },
      },
    ]);
    
    let totalLunch = 0;
    let totalDinner = 0;
    attendance.forEach(a => {
      if (a._id === "lunch") totalLunch = a.count;
      if (a._id === "dinner") totalDinner = a.count;
    });

    const daysInMonth = endOfMonth.getDate();
    const avgMembersPerMeal = Math.round((totalLunch + totalDinner) / (daysInMonth * 2));

    // 3. Payment Summary
    const payments = await Payment.aggregate([
      {
        $match: {
          messId,
          paymentDate: { $gte: startOfMonth, $lte: endOfMonth },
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
    let moneyReceived = 0;
    payments.forEach(p => {
      paymentMap.set(p._id.toString(), p.totalPaid);
      moneyReceived += p.totalPaid;
    });

    let expectedFees = 0;
    let membersPending = 0;

    activeMembers.forEach(member => {
      const fee = member.feeAmount ?? member.monthlyFee ?? 0;
      expectedFees += fee;
      const paid = paymentMap.get(member._id.toString()) || 0;
      if (paid < fee && fee > 0) {
        membersPending++;
      }
    });

    const moneyPending = Math.max(0, expectedFees - moneyReceived);

    // 4. Extra Meals Summary
    const extraMeals = await ExtraMeal.aggregate([
      {
        $match: {
          messId,
          date: { $gte: startOfMonth, $lte: endOfMonth },
        },
      },
      {
        $group: {
          _id: null,
          totalEarnings: { $sum: "$amount" },
          totalMeals: { $sum: "$quantity" },
        },
      },
    ]);

    const extraMealsEarnings = extraMeals[0]?.totalEarnings || 0;
    const totalExtraMeals = extraMeals[0]?.totalMeals || 0;

    const totalEarnings = moneyReceived + extraMealsEarnings;

    return NextResponse.json({
      success: true,
      data: {
        currentMembers,
        attendance: {
          totalLunch,
          totalDinner,
          avgMembersPerMeal,
        },
        payments: {
          moneyReceived,
          moneyPending,
          membersPending,
        },
        extraMeals: {
          totalExtraMeals,
          extraMealsEarnings,
        },
        totalEarnings,
      }
    });

  } catch (error) {
    console.error("Monthly summary error:", error);
    return authError("Failed to fetch monthly summary", 500);
  }
}
