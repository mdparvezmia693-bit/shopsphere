// app.js
// Purpose: Configures the Express application — middleware, routes, error handling.
// Kept separate from server.js so the app can be imported/tested independently.

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const customerRoutes = require("./routes/customerRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// Global middleware
app.use(cors());
app.use(express.json()); // parses JSON request bodies

// Health check
app.get("/", (req, res) => {
  res.json({ message: "ShopSphere CRM API is running 🚀" });
});

// Mounted routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/analytics", analyticsRoutes);

// 404 + centralized error handling (must be LAST)
app.use(notFound);
app.use(errorHandler);

module.exports = app;
