// controllers/analyticsController.js
// Purpose: Aggregated stats for the Admin Analytics Dashboard.

const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");

// GET /api/analytics/summary (admin)
const getSummary = async (req, res, next) => {
  try {
    const orders = await Order.find();
    const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);
    const totalOrders = orders.length;
    const totalCustomers = await User.countDocuments({ role: "customer" });
    const totalProducts = await Product.countDocuments();
    const lowStockProducts = await Product.countDocuments({ stock: { $lte: 5 } });

    const statusDistribution = {};
    ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"].forEach((s) => {
      statusDistribution[s] = orders.filter((o) => o.status === s).length;
    });

    const recentOrders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    const recentCustomers = await User.find({ role: "customer" })
      .select("-password")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalSales,
      totalOrders,
      totalCustomers,
      totalProducts,
      activeUsers: totalCustomers, // simplified: all registered customers
      lowStockProducts,
      statusDistribution,
      recentOrders,
      recentCustomers,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/analytics/sales (admin) -- simple sales-by-day summary
const getSales = async (req, res, next) => {
  try {
    const orders = await Order.find();
    const salesByDate = {};

    orders.forEach((o) => {
      const date = o.createdAt.toISOString().split("T")[0];
      salesByDate[date] = (salesByDate[date] || 0) + o.totalAmount;
    });

    res.json(salesByDate);
  } catch (error) {
    next(error);
  }
};

// GET /api/analytics/top-products (admin)
const getTopProducts = async (req, res, next) => {
  try {
    const orders = await Order.find();
    const productSales = {};

    orders.forEach((order) => {
      order.items.forEach((item) => {
        const key = item.product.toString();
        if (!productSales[key]) {
          productSales[key] = { name: item.name, quantitySold: 0, revenue: 0 };
        }
        productSales[key].quantitySold += item.quantity;
        productSales[key].revenue += item.price * item.quantity;
      });
    });

    const topProducts = Object.values(productSales)
      .sort((a, b) => b.quantitySold - a.quantitySold)
      .slice(0, 5);

    res.json(topProducts);
  } catch (error) {
    next(error);
  }
};

module.exports = { getSummary, getSales, getTopProducts };
