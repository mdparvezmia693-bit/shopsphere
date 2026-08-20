// controllers/orderController.js
// Purpose: Handles order creation (checkout) and order retrieval/status update.

const Order = require("../models/Order");
const orderService = require("../services/orderService");

// POST /api/orders (customer, protected) -- Checkout / Create Order flow
const createOrder = async (req, res, next) => {
  try {
    const { cartItems, shippingAddress, paymentMethod } = req.body;

    const order = await orderService.createOrderFromCart({
      userId: req.user._id,
      cartItems,
      shippingAddress,
      paymentMethod,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

// GET /api/orders/my-orders (customer, protected)
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/:id (protected - owner or admin)
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate("user", "name email");
    if (!order) return res.status(404).json({ message: "Order not found" });

    const isOwner = order.user._id.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};

// GET /api/orders (admin) -- all orders, with optional search/filter
const getAllOrders = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status) filter.status = status;

    let orders = await Order.find(filter).populate("user", "name email").sort({ createdAt: -1 });

    if (search) {
      const s = search.toLowerCase();
      orders = orders.filter(
        (o) =>
          o.user?.name?.toLowerCase().includes(s) ||
          o.user?.email?.toLowerCase().includes(s) ||
          o._id.toString().includes(s)
      );
    }

    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// PUT /api/orders/:id/status (admin)
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json(order);
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus };
