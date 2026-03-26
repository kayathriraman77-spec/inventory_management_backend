import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import orderRoutes from "./src/routes/orderRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import purchaseOrderRoutes from "./src/routes/purchaseOrderRoutes.js";
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("src/uploads"));
app.use("/api/purchase-orders", purchaseOrderRoutes);
/* ===============================
   DEBUG CHECK FOR PRODUCTS ROUTE
=================================*/
app.use("/api/products", (req, res, next) => {
  console.log("🔥 Products route hit");
  next();
});

/* ===============================
   ROUTES
=================================*/
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);
app.get("/", (req, res) => {
  res.send("Inventory Management API Running 🚀");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});