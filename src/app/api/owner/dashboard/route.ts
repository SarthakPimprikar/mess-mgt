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

    // Dates for today
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    // Dates for this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    // 1. Current Members
    const currentMembers = await Member.countDocuments({ messId, isActive: true });

    // 2. Today's Present
    // For simplicity, we just count unique members marked present today for either lunch or dinner
    const presentRecords = await Attendance.find({
      messId,
      date: startOfToday.toISOString().split("T")[0],
      present: true,
    }).select("memberId").lean();

    const uniquePresent = new Set(presentRecords.map(r => r.memberId.toString())).size;

    // 3. Money Collected (This Month) = Member Payments + Extra Meals
    const payments = await Payment.aggregate([
      { $match: { messId, paymentDate: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);
    const memberCollected = payments[0]?.total || 0;

    const extraMeals = await ExtraMeal.aggregate([
      { $match: { messId, date: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);
    const extraMealCollected = extraMeals[0]?.total || 0;

    const totalCollected = memberCollected + extraMealCollected;

    // 4. Money to Collect (This Month) = (Total expected member feeAmount) - (memberCollected)
    // We can aggregate feeAmount of active members
    const members = await Member.find({ messId, isActive: true }).select("feeAmount monthlyFee").lean();
    let expectedMoney = 0;
    for (const m of members) {
      expectedMoney += m.feeAmount ?? m.monthlyFee ?? 0;
    }
    
    // Note: If they collected more than expected (e.g. advance), this could be negative, so floor at 0
    const moneyToCollect = Math.max(0, expectedMoney - memberCollected);

    return NextResponse.json({
      success: true,
      data: {
        todaysPresent: uniquePresent,
        currentMembers,
        moneyCollected: totalCollected,
        moneyToCollect,
      }
    });

  } catch (error) {
    console.error("Dashboard stats error:", error);
    return authError("Failed to fetch dashboard stats", 500);
  }
}
