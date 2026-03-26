import express from "express";
import {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { getReportData } from "../controllers/productController.js";
const router = express.Router();

/* ===============================
   ADMIN ONLY ROUTES
=================================*/

// Add Product (Admin only)
router.post("/", protect, adminOnly, addProduct);

// Update Product (Admin only)
router.put("/:id", protect, adminOnly, updateProduct);

// Delete Product (Admin only)
router.delete("/:id", protect, adminOnly, deleteProduct);


/* ===============================
   PROTECTED ROUTES (Admin + User)
=================================*/

// Get All Products (Both Admin & User)
router.get("/", protect, getProducts);
// Reports data
router.get("/reports", protect, adminOnly, getReportData);
export default router;