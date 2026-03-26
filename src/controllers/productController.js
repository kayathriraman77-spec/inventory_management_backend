import Product from "../models/Product.js";
import sendSupplierEmail from "../utils/sendSupplierEmail.js";
/* ================================
   ADD PRODUCT - POST
================================ */
export const addProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================================
   GET ALL PRODUCTS - GET
================================ */
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================================
   UPDATE PRODUCT - PUT
================================ */
export const updateProduct = async (req, res) => {
  try {

    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    Object.assign(product, req.body);

    await product.save();

    /* =========================
       LOW STOCK EMAIL CHECK
    ========================= */

    if (
      product.quantity <= product.reorderLevel &&
      !product.lowStockEmailSent
    ) {
      await sendSupplierEmail(product);

      product.lowStockEmailSent = true;
      await product.save();
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================================
   DELETE PRODUCT - DELETE
================================ */
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/* ================================
   GET REPORT DATA
================================ */
export const getReportData = async (req, res) => {
  try {
    const products = await Product.find();

    const totalProducts = products.length;

    const lowStock = products.filter(
      (p) => p.quantity > 0 && p.quantity <= p.reorderLevel
    ).length;

    const outOfStock = products.filter(
      (p) => p.quantity === 0
    ).length;

    const categories = [...new Set(products.map((p) => p.category))].length;

    const totalInventoryValue = products.reduce(
      (total, p) => total + p.price * p.quantity,
      0
    );

    const mostStocked = products.reduce((max, p) =>
      p.quantity > (max?.quantity || 0) ? p : max
    , null);

    const leastStocked = products.reduce((min, p) =>
      p.quantity < (min?.quantity ?? Infinity) ? p : min
    , null);

    const highestValue = products.reduce((max, p) =>
      p.price * p.quantity > ((max?.price || 0) * (max?.quantity || 0))
        ? p
        : max
    , null);

    const avgStock =
      totalProducts === 0
        ? 0
        : Math.round(
            products.reduce((sum, p) => sum + p.quantity, 0) / totalProducts
          );

    res.json({
      summary: {
        totalProducts,
        lowStock,
        outOfStock,
        categories,
        totalInventoryValue
      },
      insights: {
        mostStocked,
        leastStocked,
        highestValue,
        avgStock
      },
      products
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};