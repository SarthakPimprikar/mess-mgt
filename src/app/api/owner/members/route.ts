import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Member from "@/models/Member";
import { requireAuth, authError } from "@/lib/auth";
import { memberSchemaZod } from "@/validations";

export async function GET(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    await connectDB();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const paymentType = searchParams.get("paymentType") || searchParams.get("planType") || "";

    const query: any = { messId: payload!.messId, isActive: true };

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }
    
    if (paymentType && paymentType !== "all") {
      query.$or = [
        { paymentType: paymentType },
        { planType: paymentType }
      ];
    }

    const members = await Member.find(query).sort({ createdAt: -1 }).lean();

    return NextResponse.json({ success: true, data: members });
  } catch (error) {
    console.error("Fetch members error:", error);
    return authError("Failed to fetch members", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    const body = await request.json();
    
    // Ensure date is processed properly for Zod coercion
    if (body.joiningDate) {
      body.joiningDate = new Date(body.joiningDate);
    }
    
    const validation = memberSchemaZod.safeParse(body);

    if (!validation.success) {
      return authError(validation.error.issues[0].message, 400);
    }

    const data = validation.data;

    await connectDB();

    // Check for duplicate phone in the same mess
    const existingMember = await Member.findOne({ phone: data.phone, messId: payload!.messId });
    if (existingMember) {
      return authError("A member with this phone number already exists", 400);
    }

    const newMember = new Member({
      ...data,
      messId: payload!.messId,
    });

    await newMember.save();

    return NextResponse.json(
      { success: true, message: "Member created successfully", data: newMember },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create member error:", error);
    return authError("Failed to create member", 500);
  }
}
