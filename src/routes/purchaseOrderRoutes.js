import express from "express";
import {
  createPurchaseOrder,
  getPurchaseOrders,
  markOrderDelivered
} from "../controllers/purchaseOrderController.js";

const router = express.Router();

/* CREATE PURCHASE ORDER */
router.post("/create", createPurchaseOrder);

/* GET PURCHASE ORDERS */
router.get("/", getPurchaseOrders);
router.put("/deliver/:orderId", markOrderDelivered);
export default router;