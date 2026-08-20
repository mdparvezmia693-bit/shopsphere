// seed/seed.js
// Purpose: Populates the database with an admin, sample customers, and
// sample products so the app is immediately testable after setup.
// Run with: npm run seed  (from inside /server)

const dotenv = require("dotenv");
dotenv.config();

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Product = require("../models/Product");

const seedData = async () => {
  try {
    await connectDB();

    console.log("Clearing old data...");
    await User.deleteMany();
    await Product.deleteMany();

    console.log("Creating admin...");
    const hashedAdminPassword = await bcrypt.hash("Admin123", 10);
    await User.create({
      name: "ShopSphere Admin",
      email: "admin@shopsphere.com",
      password: hashedAdminPassword,
      phone: "01700000000",
      role: "admin",
    });

    console.log("Creating sample customers...");
    const hashedPassword = await bcrypt.hash("Customer123", 10);
    await User.insertMany([
      { name: "Rahim Uddin", email: "rahim@example.com", password: hashedPassword, phone: "01710000001", role: "customer" },
      { name: "Karim Ahmed", email: "karim@example.com", password: hashedPassword, phone: "01710000002", role: "customer" },
      { name: "Ayesha Khatun", email: "ayesha@example.com", password: hashedPassword, phone: "01710000003", role: "customer" },
    ]);

    console.log("Creating sample products...");
    await Product.insertMany([
      { name: "Wireless Mouse", description: "Ergonomic 2.4GHz wireless mouse", price: 850, category: "Electronics", stock: 30, rating: 4.3, image: "https://placehold.co/400x300?text=Mouse" },
      { name: "Bluetooth Headphones", description: "Over-ear noise cancelling headphones", price: 2500, category: "Electronics", stock: 15, rating: 4.6, image: "https://placehold.co/400x300?text=Headphones" },
      { name: "Men's Casual Shirt", description: "Cotton slim-fit casual shirt", price: 950, category: "Fashion", stock: 40, rating: 4.1, image: "https://placehold.co/400x300?text=Shirt" },
      { name: "Women's Handbag", description: "Leather handbag with adjustable strap", price: 1800, category: "Fashion", stock: 3, rating: 4.5, image: "https://placehold.co/400x300?text=Handbag" },
      { name: "Analog Wrist Watch", description: "Stainless steel analog watch", price: 1500, category: "Accessories", stock: 20, rating: 4.2, image: "https://placehold.co/400x300?text=Watch" },
      { name: "Sunglasses", description: "UV-protected polarized sunglasses", price: 700, category: "Accessories", stock: 25, rating: 4.0, image: "https://placehold.co/400x300?text=Sunglasses" },
      { name: "Non-Stick Cookware Set", description: "5-piece non-stick cookware set", price: 3200, category: "Home", stock: 10, rating: 4.4, image: "https://placehold.co/400x300?text=Cookware" },
      { name: "LED Table Lamp", description: "Adjustable brightness LED lamp", price: 650, category: "Home", stock: 4, rating: 4.0, image: "https://placehold.co/400x300?text=Lamp" },
      { name: "Basmati Rice 5kg", description: "Premium quality basmati rice", price: 750, category: "Grocery", stock: 50, rating: 4.7, image: "https://placehold.co/400x300?text=Rice" },
      { name: "Organic Honey 500g", description: "100% pure organic honey", price: 450, category: "Grocery", stock: 35, rating: 4.6, image: "https://placehold.co/400x300?text=Honey" },
    ]);

    console.log("✅ Seeding complete!");
    console.log("Admin login -> email: admin@shopsphere.com | password: Admin123");
    process.exit();
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

seedData();
