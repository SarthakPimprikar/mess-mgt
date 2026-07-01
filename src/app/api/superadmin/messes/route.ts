import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Mess from "@/models/Mess";
import User from "@/models/User";
import { requireAuth, authError } from "@/lib/auth";
import { createMessSchema } from "@/validations";
import { hashPassword } from "@/utils/password";

export async function GET() {
  try {
    const { error } = await requireAuth(["superadmin"]);
    if (error) return error;

    await connectDB();

    const messes = await Mess.find()
      .populate("ownerId", "name phone")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, data: messes });
  } catch (error) {
    console.error("Fetch messes error:", error);
    return authError("Failed to fetch messes", 500);
  }
}

export async function POST(request: NextRequest) {
  let session = null;
  try {
    const { error } = await requireAuth(["superadmin"]);
    if (error) return error;

    const body = await request.json();
    const validation = createMessSchema.safeParse(body);

    if (!validation.success) {
      return authError(validation.error.issues[0].message, 400);
    }

    const data = validation.data;

    await connectDB();

    // Ensure collections exist to prevent 'Cannot create namespace in multi-document transaction' error
    try {
      await User.createCollection();
    } catch (e) { /* ignore if already exists */ }
    try {
      await Mess.createCollection();
    } catch (e) { /* ignore if already exists */ }

    // Check for duplicate phone number
    const existingUser = await User.findOne({ phone: data.phone });
    if (existingUser) {
      return authError("Phone number is already registered", 400);
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password);

    // Use transaction to ensure both Mess and User are created
    session = await mongoose.startSession();
    session.startTransaction();

    // 1. Create User (Owner)
    const newOwner = new User({
      name: data.ownerName,
      phone: data.phone,
      password: hashedPassword,
      role: "owner",
      isActive: true,
    });

    await newOwner.save({ session });

    // 2. Create Mess
    const newMess = new Mess({
      name: data.messName,
      address: data.address || "N/A",
      ownerId: newOwner._id,
      isActive: true,
    });

    await newMess.save({ session });

    // 3. Link Mess to Owner
    newOwner.messId = newMess._id;
    await newOwner.save({ session });

    await session.commitTransaction();
    session.endSession();

    return NextResponse.json(
      { success: true, message: "Mess created successfully" },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Create mess error:", error);
    if (session) {
      await session.abortTransaction();
      session.endSession();
    }
    return authError(error.message || "Failed to create mess", 500);
  }
}

