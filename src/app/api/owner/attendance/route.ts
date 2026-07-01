import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Member from "@/models/Member";
import Attendance from "@/models/Attendance";
import { requireAuth, authError } from "@/lib/auth";
import { saveAttendanceSchema } from "@/validations";

export async function GET(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    await connectDB();

    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");
    const mealType = searchParams.get("mealType");

    if (!date || !mealType) {
      return authError("Date and mealType are required", 400);
    }

    if (mealType !== "lunch" && mealType !== "dinner") {
      return authError("mealType must be 'lunch' or 'dinner'", 400);
    }

    // 1. Fetch eligible members
    const eligibleMealPackages = mealType === "lunch" ? ["lunch", "both"] : ["dinner", "both"];
    
    // Support backwards compatibility for older records without mealPackage (defaults to both logically if not set)
    const members = await Member.find({
      messId: payload!.messId,
      isActive: true,
      $or: [
        { mealPackage: { $in: eligibleMealPackages as any[] } },
        { mealPackage: { $exists: false } }
      ]
    }).select("name roomNumber paymentType planType mealPackage feeAmount monthlyFee phone").sort({ name: 1 }).lean();

    // 2. Fetch today's attendance records for these members
    const attendanceRecords = await Attendance.find({
      messId: payload!.messId,
      date,
      mealType,
    }).lean();

    // Create a map for quick lookup
    const attendanceMap = new Map();
    for (const record of attendanceRecords) {
      attendanceMap.set(record.memberId.toString(), record.present);
    }

    // 3. Merge data
    const data = members.map((member: any) => ({
      _id: member._id,
      name: member.name,
      roomNumber: member.roomNumber,
      paymentType: member.paymentType || member.planType || "monthly",
      mealPackage: member.mealPackage || "both",
      present: attendanceMap.has(member._id.toString()) ? attendanceMap.get(member._id.toString()) : null,
    }));

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Fetch attendance error:", error);
    return authError("Failed to fetch attendance data", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    const body = await request.json();
    const validation = saveAttendanceSchema.safeParse(body);

    if (!validation.success) {
      return authError(validation.error.issues[0].message, 400);
    }

    const { date, mealType, records } = validation.data;

    await connectDB();

    // Use bulkWrite to perform an upsert on all records efficiently
    const bulkOps = records.map((record) => ({
      updateOne: {
        filter: {
          memberId: record.memberId,
          messId: payload!.messId,
          date,
          mealType,
        },
        update: {
          $set: {
            present: record.present,
            markedBy: payload!.userId,
          },
        },
        upsert: true,
      },
    }));

    if (bulkOps.length > 0) {
      await Attendance.bulkWrite(bulkOps);
    }

    return NextResponse.json(
      { success: true, message: "Attendance saved successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Save attendance error:", error);
    return authError(error.message || "Failed to save attendance", 500);
  }
}
