import mongoose, { Schema, Model } from "mongoose";
import type { IMessDocument } from "@/types";

const MessSchema = new Schema<IMessDocument>(
  {
    name: {
      type: String,
      required: [true, "Mess name is required"],
      trim: true,
      minlength: [2, "Mess name must be at least 2 characters"],
      maxlength: [200, "Mess name must be at most 200 characters"],
    },
    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true,
      minlength: [5, "Address must be at least 5 characters"],
      maxlength: [500, "Address must be at most 500 characters"],
    },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Owner is required"],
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
MessSchema.index({ ownerId: 1 });
MessSchema.index({ isActive: 1 });

const Mess: Model<IMessDocument> =
  mongoose.models.Mess || mongoose.model<IMessDocument>("Mess", MessSchema);

export default Mess;
