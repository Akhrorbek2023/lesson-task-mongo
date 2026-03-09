import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["paid", "pending", "canceled"],
      required: true
    },
    total: {
      type: Number,
      required: true
    },
    itemsCount: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
