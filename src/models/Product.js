import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    sku: {
      type: String,
      unique: true,
      sparse: true, // allows old data without sku
    },

    category: {
      type: String,
      default: "General",
    },

    quantity: {
      type: Number,
      required: true,
      default: 0,
    },

    price: {
      type: Number,
      required: true,
      default: 0,
    },

    reorderLevel: {
      type: Number,
      default: 5,
    },

    
supplierName: {
  type: String,
  required: true
},

supplierEmail: {
  type: String,
  required: true
},
lowStockEmailSent: {
  type: Boolean,
  default: false
},

    description: {
      type: String,
      default: "",
    },
    image: {
  type: String,
  default: ""
},
    status: {
  type: String,
  enum: ["In Stock", "Low Stock", "Out Of Stock"],
  default: "In Stock"
},

  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);