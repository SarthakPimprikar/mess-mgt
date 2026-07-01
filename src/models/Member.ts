import mongoose, { Schema, Model } from "mongoose";
import type { IMemberDocument } from "@/types";

const MemberSchema = new Schema<IMemberDocument>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name must be at most 100 characters"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^\d{10}$/, "Please fill a valid 10-digit mobile number"],
    },
    roomNumber: {
      type: String,
      trim: true,
      maxlength: [20, "Room number must be at most 20 characters"],
    },
    planType: {
      type: String, // Legacy
    },
    monthlyFee: {
      type: Number, // Legacy
    },
    paymentType: {
      type: String,
      enum: ["monthly", "weekly", "daily", "oneTime"],
      default: "monthly",
    },
    mealPackage: {
      type: String,
      enum: ["lunch", "dinner", "both"],
      default: "both",
    },
    feeAmount: {
      type: Number,
      required: [true, "Fee amount is required"],
      min: [0, "Fee cannot be negative"],
      default: 0,
    },
    joiningDate: {
      type: Date,
      required: [true, "Joining date is required"],
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Notes must be at most 500 characters"],
    },
    photo: {
      type: String,
    },
    messId: {
      type: Schema.Types.ObjectId,
      ref: "Mess",
      required: [true, "Mess ID is required"],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
MemberSchema.index({ messId: 1 });
MemberSchema.index({ phone: 1, messId: 1 }, { unique: true }); // A phone number should be unique per mess
MemberSchema.index({ isActive: 1 });

const Member: Model<IMemberDocument> =
  mongoose.models.Member || mongoose.model<IMemberDocument>("Member", MemberSchema);

export default Member;
