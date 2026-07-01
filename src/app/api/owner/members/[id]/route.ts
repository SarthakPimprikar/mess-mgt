import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Member from "@/models/Member";
import { requireAuth, authError } from "@/lib/auth";
import { memberSchemaZod } from "@/validations";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    await connectDB();
    const { id } = await params;

    const member = await Member.findOne({
      _id: id,
      messId: payload!.messId,
    }).lean();

    if (!member) {
      return authError("Member not found", 404);
    }

    return NextResponse.json({ success: true, data: member });
  } catch (error) {
    console.error("Fetch member details error:", error);
    return authError("Failed to fetch member details", 500);
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { payload, error } = await requireAuth(["owner"]);
    if (error) return error;

    const body = await request.json();
    
    // Validate if trying to update all fields, otherwise if only disabling just update isActive
    let updateData = body;
    
    // Full update validation
    if (Object.keys(body).length > 1 || (Object.keys(body).length === 1 && !("isActive" in body))) {
      if (body.joiningDate) {
        body.joiningDate = new Date(body.joiningDate);
      }
      const validation = memberSchemaZod.safeParse(body);

      if (!validation.success) {
        return authError(validation.error.issues[0].message, 400);
      }
      updateData = validation.data;
    }

    await connectDB();
    const { id } = await params;

    const member = await Member.findOneAndUpdate(
      { _id: id, messId: payload!.messId },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!member) {
      return authError("Member not found", 404);
    }

    return NextResponse.json({ 
      success: true, 
      message: "Member updated successfully",
      data: member 
    });
  } catch (error) {
    console.error("Update member error:", error);
    return authError("Failed to update member", 500);
  }
}
