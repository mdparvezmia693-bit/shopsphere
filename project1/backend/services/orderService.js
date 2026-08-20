// services/orderService.js
// Purpose: Business logic for creating an order — validating stock,
// calculating totals, and reducing stock. Kept out of the controller.

const Product = require("../models/Product");
const Order = require("../models/Order");

const createOrderFromCart = async ({ userId, cartItems, shippingAddress, paymentMethod }) => {
  if (!cartItems || cartItems.length === 0) {
    const error = new Error("Cart is empty");
    error.statusCode = 400;
    throw error;
  }

  let totalAmount = 0;
  const orderItems = [];

  // Step 1: validate stock for every item BEFORE creating anything
  for (const item of cartItems) {
    const product = await Product.findById(item.productId);
    if (!product) {
      const error = new Error(`Product not found: ${item.productId}`);
      error.statusCode = 404;
      throw error;
    }
    if (product.stock < item.quantity) {
      const error = new Error(`Insufficient stock for "${product.name}". Only ${product.stock} left.`);
      error.statusCode = 400;
      throw error;
    }

    totalAmount += product.price * item.quantity;
    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
    });
  }

  // Step 2: create the order
  const order = await Order.create({
    user: userId,
    items: orderItems,
    shippingAddress,
    paymentMethod,
    totalAmount,
    status: "Pending",
  });

  // Step 3: reduce stock for each product
  for (const item of cartItems) {
    await Product.findByIdAndUpdate(item.productId, {
      $inc: { stock: -item.quantity },
    });
  }

  return order;
};

module.exports = { createOrderFromCart };
