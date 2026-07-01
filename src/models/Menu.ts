import mongoose, { Schema, Model } from "mongoose";
import type { IMenuDocument } from "@/types";

const MenuSchema = new Schema<IMenuDocument>(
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
    lunchItems: {
      type: [String],
      default: [],
    },
    dinnerItems: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

MenuSchema.index({ messId: 1, date: 1 }, { unique: true });

const Menu: Model<IMenuDocument> =
  mongoose.models.Menu || mongoose.model<IMenuDocument>("Menu", MenuSchema);

export default Menu;
