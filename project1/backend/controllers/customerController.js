// controllers/customerController.js
// Purpose: Admin-facing endpoints to view customers and their purchase history.

const User = require("../models/User");
const Order = require("../models/Order");

// GET /api/customers (admin)
const getCustomers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const filter = { role: "customer" };
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const customers = await User.find(filter).select("-password").sort({ createdAt: -1 });

    // attach total orders & total spending for each customer
    const withStats = await Promise.all(
      customers.map(async (c) => {
        const orders = await Order.find({ user: c._id });
        const totalSpending = orders.reduce((sum, o) => sum + o.totalAmount, 0);
        return {
          ...c.toObject(),
          totalOrders: orders.length,
          totalSpending,
        };
      })
    );

    res.json(withStats);
  } catch (error) {
    next(error);
  }
};

// GET /api/customers/:id (admin)
const getCustomerById = async (req, res, next) => {
  try {
    const customer = await User.findById(req.params.id).select("-password");
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    const orders = await Order.find({ user: customer._id }).sort({ createdAt: -1 });
    const totalSpending = orders.reduce((sum, o) => sum + o.totalAmount, 0);

    res.json({
      customer,
      orders,
      totalOrders: orders.length,
      totalSpending,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCustomers, getCustomerById };
