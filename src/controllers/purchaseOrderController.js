import PurchaseOrder from "../models/PurchaseOrder.js";
import Product from "../models/Product.js";
import sendSupplierEmail from "../utils/sendSupplierEmail.js";

/* ==============================
   CREATE PURCHASE ORDER
============================== */

export const createPurchaseOrder = async (req, res) => {

  try {

    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    const order = new PurchaseOrder({
      productName: product.name,
      quantity: quantity,
      supplierName: product.supplierName,
      supplierEmail: product.supplierEmail
    });

    await order.save();

    /* SEND EMAIL TO SUPPLIER */

    await sendSupplierEmail(product);

    res.status(201).json({
      success: true,
      message: "Purchase Order Created & Email Sent",
      order
    });

  } catch (error) {

    console.error("Create Order Error:", error);

    res.status(500).json({
      success: false,
      message: "Error creating purchase order",
      error: error.message
    });

  }

};


/* ==============================
   GET ALL PURCHASE ORDERS
============================== */

export const getPurchaseOrders = async (req, res) => {

  try {

    const orders = await PurchaseOrder.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Error fetching purchase orders",
      error: error.message
    });

  }

};


/* ==============================
   MARK ORDER AS DELIVERED
============================== */

export const markOrderDelivered = async (req, res) => {

  try {

    const { orderId } = req.params;

    const order = await PurchaseOrder.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    if (order.status === "Delivered") {
      return res.status(400).json({
        success: false,
        message: "Order already delivered"
      });
    }

    const product = await Product.findOne({ name: order.productName });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    /* UPDATE STOCK */

    product.quantity += order.quantity;

    await product.save();

    order.status = "Delivered";

    await order.save();

    res.json({
      success: true,
      message: "Order delivered and stock updated"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Error updating order",
      error: error.message
    });

  }

};