import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import ExtraMeal from "@/models/ExtraMeal";
import { requireAuth, authError } from "@/lib/auth";
import { extraMealSchema } from "@/validations";

export async function GET(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    await connectDB();

    const extraMeals = await ExtraMeal.find({
      messId: payload!.messId,
    })
      .sort({ date: -1, createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, data: extraMeals });
  } catch (error) {
    console.error("Fetch extra meals error:", error);
    return authError("Failed to fetch extra meals data", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    const body = await request.json();
    const validation = extraMealSchema.safeParse(body);

    if (!validation.success) {
      return authError(validation.error.issues[0].message, 400);
    }

    const { date, mealType, quantity, amount, paymentMethod, notes } = validation.data;

    await connectDB();

    const extraMeal = await ExtraMeal.create({
      messId: payload!.messId,
      date,
      mealType,
      quantity,
      amount,
      paymentMethod,
      notes,
      createdBy: payload!.userId,
    });

    return NextResponse.json(
      { success: true, message: "Extra meal added successfully", data: extraMeal },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Add extra meal error:", error);
    return authError(error.message || "Failed to add extra meal", 500);
  }
}
