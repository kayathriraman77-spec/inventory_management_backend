import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { updateProductStatus } from "../utils/updateProductStatus.js";
import { sendLowStockEmail } from "../utils/sendLowStockEmail.js";

/* ===============================
   CREATE ORDER WITH STOCK LOGIC
=================================*/
export const createOrder = async (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    // 🔍 Check stock for each item
    for (let item of items) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          message: `Product not found: ${item.name}`,
        });
      }

      // ❌ Not enough stock
      if (product.quantity < item.quantity) {
        return res.status(400).json({
          message: `Not enough stock available for ${product.name}`,
        });
      }
    }

    // ✅ Deduct stock after validation
    for (let item of items) {
      const product = await Product.findById(item.productId);

      product.quantity -= item.quantity;

      // 🔄 Update product status
      updateProductStatus(product);

      await product.save();

      // 🔔 LOW STOCK EMAIL ALERT
      if (product.quantity > 0 && product.quantity <= product.reorderLevel) {
        await sendLowStockEmail(product);
      }
    }

    // ✅ Create order
    const newOrder = new Order({
      user: req.user._id,
      items,
      totalAmount,
      status: "Ordered",
    });

    const savedOrder = await newOrder.save();

    res.status(201).json(savedOrder);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};