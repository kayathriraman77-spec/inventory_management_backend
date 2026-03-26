
import mongoose from "mongoose";

const purchaseOrderSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
    },

    supplierName: {
      type: String,
      required: true,
    },

    supplierEmail: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Ordered", "Delivered"],
      default: "Ordered",
    },
  },
  { timestamps: true }
);

export default mongoose.model("PurchaseOrder", purchaseOrderSchema);