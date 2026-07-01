import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Menu from "@/models/Menu";
import { requireAuth, authError } from "@/lib/auth";
import { menuSchema } from "@/validations";

function getStartOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export async function GET(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    await connectDB();

    const today = getStartOfToday();

    let menu = await Menu.findOne({ messId: payload!.messId, date: today }).lean();

    // Auto-create if it doesn't exist
    if (!menu) {
      const newMenu = await Menu.create({
        messId: payload!.messId,
        date: today,
        lunchItems: [],
        dinnerItems: [],
      });
      menu = newMenu.toObject();
    }

    return NextResponse.json({ success: true, data: menu });
  } catch (error) {
    console.error("Fetch menu error:", error);
    return authError("Failed to fetch menu", 500);
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    const body = await request.json();
    const validation = menuSchema.safeParse(body);

    if (!validation.success) {
      return authError(validation.error.issues[0].message, 400);
    }

    await connectDB();
    const today = getStartOfToday();

    const menu = await Menu.findOneAndUpdate(
      { messId: payload!.messId, date: today },
      {
        $set: {
          lunchItems: validation.data.lunchItems,
          dinnerItems: validation.data.dinnerItems,
        },
      },
      { new: true, upsert: true }
    ).lean();

    return NextResponse.json({ success: true, message: "Menu updated", data: menu });
  } catch (error: any) {
    console.error("Update menu error:", error);
    return authError(error.message || "Failed to update menu", 500);
  }
}
