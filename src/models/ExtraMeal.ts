import mongoose, { Schema, Model } from "mongoose";
import type { IExtraMealDocument } from "@/types";

const ExtraMealSchema = new Schema<IExtraMealDocument>(
  {
    messId: {
      type: Schema.Types.ObjectId,
      ref: "Mess",
      required: [true, "Mess ID is required"],
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
    },
    mealType: {
      type: String,
      enum: ["lunch", "dinner"],
      required: [true, "Meal type is required"],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity must be at least 1"],
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0, "Amount cannot be negative"],
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "upi", "bank"],
      required: [true, "Payment method is required"],
    },
    notes: {
      type: String,
      maxlength: [200, "Notes must be at most 200 characters"],
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Created by (Owner ID) is required"],
    },
  },
  {
    timestamps: true,
  }
);

ExtraMealSchema.index({ messId: 1, date: -1 });

const ExtraMeal: Model<IExtraMealDocument> =
  mongoose.models.ExtraMeal || mongoose.model<IExtraMealDocument>("ExtraMeal", ExtraMealSchema);

export default ExtraMeal;
