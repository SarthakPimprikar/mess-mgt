import mongoose, { Schema, Model } from "mongoose";
import type { IAttendanceDocument } from "@/types";

const AttendanceSchema = new Schema<IAttendanceDocument>(
  {
    memberId: {
      type: Schema.Types.ObjectId,
      ref: "Member",
      required: [true, "Member ID is required"],
    },
    messId: {
      type: Schema.Types.ObjectId,
      ref: "Mess",
      required: [true, "Mess ID is required"],
    },
    date: {
      type: String,
      required: [true, "Date is required"], // YYYY-MM-DD
    },
    mealType: {
      type: String,
      enum: ["lunch", "dinner"],
      required: [true, "Meal type is required"],
    },
    present: {
      type: Boolean,
      required: [true, "Present status is required"],
    },
    markedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Marked by (Owner ID) is required"],
    },
  },
  {
    timestamps: true,
  }
);

// Unique compound index to prevent duplicate attendance entries for the same member, date, and meal
AttendanceSchema.index({ memberId: 1, date: 1, mealType: 1 }, { unique: true });
AttendanceSchema.index({ messId: 1, date: 1, mealType: 1 });

const Attendance: Model<IAttendanceDocument> =
  mongoose.models.Attendance || mongoose.model<IAttendanceDocument>("Attendance", AttendanceSchema);

export default Attendance;
