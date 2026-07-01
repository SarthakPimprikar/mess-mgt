import mongoose, { Schema, Model } from "mongoose";
import type { IPaymentDocument } from "@/types";

const PaymentSchema = new Schema<IPaymentDocument>(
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
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [1, "Amount must be at least 1"],
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "upi", "bank"],
      required: [true, "Payment method is required"],
    },
    paymentDate: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      maxlength: [200, "Notes must be at most 200 characters"],
    },
    receivedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Received by (Owner ID) is required"],
    },
  },
  {
    timestamps: true,
  }
);

PaymentSchema.index({ memberId: 1, paymentDate: -1 });
PaymentSchema.index({ messId: 1, paymentDate: -1 });

const Payment: Model<IPaymentDocument> =
  mongoose.models.Payment || mongoose.model<IPaymentDocument>("Payment", PaymentSchema);

export default Payment;
