// // models/Product.js
// // Purpose: Defines a product in the catalog / inventory.

// const mongoose = require("mongoose");

// const productSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true, trim: true },
//     description: { type: String, required: true },
//     price: { type: Number, required: true, min: 0 },
//     category: {
//       type: String,
//       required: true,
//       enum: ["Electronics", "Fashion", "Accessories", "Home", "Grocery"],
//     },
//     image: { type: String, default: "https://placehold.co/400x300?text=Product" },
//     stock: { type: Number, required: true, min: 0, default: 0 },
//     rating: { type: Number, min: 0, max: 5, default: 4 },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Product", productSchema);




// const mongoose = require('mongoose');
// const productSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   category: {
//     type: String,
//     required: true,
//     enum: ['Electronics', 'Fashion', 'Accessories', 'Home', 'Grocery'],
//     trim: true
//   },
//   price: {
//     type: Number,
//     required: true,
//     min: 0
//   },
//   rating: {
//     type: Number,
//     required: true,
//     min: 0,
//     max: 5
//   },
//   stock: {
//     type: Number,
//     required: true,
//     min: 0,
//     default: 0
//   },
//   image: {
//     type: String,
//     required: true
//   },
//   description: {
//     type: String,
//     required: true
//   }
// }, {
//   timestamps: true // createdAt, updatedAt auto add hobe
// });

// module.exports = mongoose.model('Product', productSchema);



const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Electronics",
        "Fashion",
        "Accessories",
        "Home",
        "Grocery",
      ],
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    rating: {
      type: Number,
      required: true,
      min: 0,
      max: 5,
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    image: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
