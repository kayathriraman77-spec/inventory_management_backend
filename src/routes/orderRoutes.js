import express from "express";
import { createOrder } from "../controllers/orderController.js";
import Order from "../models/Order.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/* CREATE ORDER */
router.post("/", protect, createOrder);

/* GET USER ORDERS (EXISTING - TOUCH PANLA) */
router.get("/", protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 });

  res.json(orders);
});

/* ✅ NEW: GET ALL ORDERS FOR ADMIN */
router.get("/all", protect, async (req, res) => {
  try {

    // OPTIONAL SECURITY (remove venumna remove pannalam)
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const orders = await Order.find().sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* UPDATE STATUS */
router.put("/:id", protect, async (req, res) => {
  const updated = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(updated);
});

export default router;