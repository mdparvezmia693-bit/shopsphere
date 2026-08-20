require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");


const products = [
  {
    name: "Mechanical Gaming Keyboard",
    category: "Electronics",
    price: 75,
    rating: 4.6,
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=500&auto=format&fit=crop",
    description:
      "RGB backlit mechanical keyboard with tactile blue switches.",
  },

  {
    name: "Ergonomic Wireless Mouse",
    category: "Electronics",
    price: 28.5,
    rating: 4.4,
    stock: 35,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=500&auto=format&fit=crop",
    description:
      "Comfortable design with adjustable DPI for desktop efficiency.",
  },

  {
    name: "4K Ultra HD Smart Monitor 27-inch",
    category: "Electronics",
    price: 310,
    rating: 4.8,
    stock: 9,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=500&auto=format&fit=crop",
    description:
      "Crystal clear display with HDR support and frameless bezel.",
  },
  {
    "name": "Portable Bluetooth Speaker",
    "category": "Electronics",
    "price": 42.00,
    "rating": 4.5,
    "stock": 28,
    "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=500&auto=format&fit=crop",
    "description": "Waterproof compact speaker with deep bass and 12h playtime."
  },
  {
    "name": "Full HD Webcam with Microphone",
    "category": "Electronics",
    "price": 38.00,
    "rating": 4.3,
    "stock": 14,
    "image": "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?q=80&w=500&auto=format&fit=crop",
    "description": "1080p webcam ideal for video conferencing and online streaming."
  },
  {
    "name": "USB-C Multi-port Hub",
    "category": "Electronics",
    "price": 24.99,
    "rating": 4.2,
    "stock": 45,
    "image": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=500&auto=format&fit=crop",
    "description": "7-in-1 adapter with HDMI, USB 3.0, and SD card reader."
  },
  {
    "name": "Fast Wireless Charging Pad",
    "category": "Electronics",
    "price": 18.00,
    "rating": 4.1,
    "stock": 60,
    "image": "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?q=80&w=500&auto=format&fit=crop",
    "description": "15W quick charging pad compatible with all Qi-enabled devices."
  },
  {
    "name": "True Wireless Earbuds",
    "category": "Electronics",
    "price": 49.99,
    "rating": 4.6,
    "stock": 22,
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=500&auto=format&fit=crop",
    "description": "In-ear wireless earbuds with touch controls and charging case."
  },
  {
    "name": "External Hard Drive 2TB",
    "category": "Electronics",
    "price": 68.00,
    "rating": 4.7,
    "stock": 16,
    "image": "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?q=80&w=500&auto=format&fit=crop",
    "description": "High-speed portable external storage for backups and media."
  },
  {
    "name": "Smart LED Desk Lamp",
    "category": "Electronics",
    "price": 32.00,
    "rating": 4.4,
    "stock": 19,
    "image": "https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=500&auto=format&fit=crop",
    "description": "Dimmable desk lamp with touch sensor controls and USB port."
  },
  {
    "name": "Men's Slim Fit Casual Shirt",
    "category": "Fashion",
    "price": 34.00,
    "rating": 4.3,
    "stock": 25,
    "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=500&auto=format&fit=crop",
    "description": "100% cotton long-sleeve casual button-down shirt."
  },
  {
    "name": "Women's Floral Summer Dress",
    "category": "Fashion",
    "price": 48.00,
    "rating": 4.7,
    "stock": 14,
    "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=500&auto=format&fit=crop",
    "description": "Lightweight breathable summer dress with a vibrant pattern."
  },
  {
    "name": "Unisex Oversized Hoodie",
    "category": "Fashion",
    "price": 52.00,
    "rating": 4.8,
    "stock": 30,
    "image": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=500&auto=format&fit=crop",
    "description": "Cozy fleece-lined hoodie designed for ultimate comfort."
  },
  {
    "name": "Men's Stretch Chino Pants",
    "category": "Fashion",
    "price": 42.50,
    "rating": 4.4,
    "stock": 18,
    "image": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=500&auto=format&fit=crop",
    "description": "Versatile slim-fit trousers perfect for work and weekend outings."
  },
  {
    "name": "Women's High-Waisted Leggings",
    "category": "Fashion",
    "price": 26.00,
    "rating": 4.5,
    "stock": 40,
    "image": "https://images.unsplash.com/photo-1506629082925-2368c7426c70?q=80&w=500&auto=format&fit=crop",
    "description": "Stretchable activewear leggings for yoga, gym, or everyday wear."
  },
  {
    "name": "Classic Leather Biker Jacket",
    "category": "Fashion",
    "price": 140.00,
    "rating": 4.9,
    "stock": 6,
    "image": "https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=500&auto=format&fit=crop",
    "description": "Timeless faux leather jacket with front zip and lapel collar."
  },
  {
    "name": "Lightweight Running Sneakers",
    "category": "Fashion",
    "price": 78.00,
    "rating": 4.6,
    "stock": 21,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500&auto=format&fit=crop",
    "description": "Cushioned athletic shoes designed for daily running and training."
  },
  {
    "name": "Formal Tailored Blazer",
    "category": "Fashion",
    "price": 115.00,
    "rating": 4.5,
    "stock": 8,
    "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=500&auto=format&fit=crop",
    "description": "Sharp suit blazer tailored for modern business attire."
  },
  {
    "name": "Casual Slip-On Loafers",
    "category": "Fashion",
    "price": 58.00,
    "rating": 4.2,
    "stock": 15,
    "image": "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=500&auto=format&fit=crop",
    "description": "Comfortable suede loafers suitable for smart-casual wear."
  },
  {
    "name": "Women's Knit Cardigan Sweater",
    "category": "Fashion",
    "price": 39.00,
    "rating": 4.4,
    "stock": 23,
    "image": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=500&auto=format&fit=crop",
    "description": "Soft open-front cardigan sweater ideal for layering."
  },
  {
    "name": "Genuine Leather Wallet",
    "category": "Accessories",
    "price": 30.00,
    "rating": 4.7,
    "stock": 35,
    "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=500&auto=format&fit=crop",
    "description": "Bifold RFID-blocking leather wallet with multiple card slots."
  },
  {
    "name": "Stainless Steel Minimalist Watch",
    "category": "Accessories",
    "price": 110.00,
    "rating": 4.8,
    "stock": 12,
    "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=500&auto=format&fit=crop",
    "description": "Elegant analog wristwatch with scratch-resistant glass."
  },
  {
    "name": "Canvas Messenger Bag",
    "category": "Accessories",
    "price": 46.00,
    "rating": 4.3,
    "stock": 17,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500&auto=format&fit=crop",
    "description": "Vintage canvas crossbody shoulder bag for daily travel."
  },
  {
    "name": "Adjustable Leather Belt",
    "category": "Accessories",
    "price": 22.00,
    "rating": 4.5,
    "stock": 50,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500&auto=format&fit=crop",
    "description": "Classic black leather belt with silver pin buckle."
  },
  {
    "name": "Winter Knit Beanie & Scarf Set",
    "category": "Accessories",
    "price": 25.00,
    "rating": 4.6,
    "stock": 29,
    "image": "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=500&auto=format&fit=crop",
    "description": "Warm acrylic knit beanie and matching scarf."
  },
  {
    "name": "Aviator Style Sunglasses",
    "category": "Accessories",
    "price": 29.00,
    "rating": 4.4,
    "stock": 33,
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=500&auto=format&fit=crop",
    "description": "Metal frame aviator sunglasses with gradient lenses."
  },
  {
    "name": "Waterproof Travel Duffle Bag",
    "category": "Accessories",
    "price": 55.00,
    "rating": 4.7,
    "stock": 11,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500&auto=format&fit=crop",
    "description": "Heavy-duty gym and weekend travel bag with shoe compartment."
  },
  {
    "name": "Sterling Silver Pendant Necklace",
    "category": "Accessories",
    "price": 40.00,
    "rating": 4.5,
    "stock": 20,
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=500&auto=format&fit=crop",
    "description": "Elegant minimalist pendant necklace for special occasions."
  },
  {
    "name": "Adjustable Baseball Cap",
    "category": "Accessories",
    "price": 16.00,
    "rating": 4.2,
    "stock": 42,
    "image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=500&auto=format&fit=crop",
    "description": "Classic 100% cotton washed dad hat."
  },
  {
    "name": "Leather Laptop Sleeve 15-inch",
    "category": "Accessories",
    "price": 32.00,
    "rating": 4.6,
    "stock": 27,
    "image": "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=500&auto=format&fit=crop",
    "description": "Slim protective sleeve lined with soft microfiber."
  },
  {
    "name": "Ergonomic Memory Foam Pillow",
    "category": "Home",
    "price": 36.00,
    "rating": 4.6,
    "stock": 15,
    "image": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=500&auto=format&fit=crop",
    "description": "Cervical pillow designed for neck and shoulder support."
  },
  {
    "name": "Stainless Steel Insulated Water Bottle",
    "category": "Home",
    "price": 22.00,
    "rating": 4.8,
    "stock": 50,
    "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=500&auto=format&fit=crop",
    "description": "Double-wall vacuum bottle keeps drinks cold for 24h."
  },
  {
    "name": "Electric Espresso Coffee Maker",
    "category": "Home",
    "price": 129.00,
    "rating": 4.7,
    "stock": 8,
    "image": "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?q=80&w=500&auto=format&fit=crop",
    "description": "Compact espresso machine with milk frother wand."
  },
  {
    "name": "100% Egyptian Cotton Bedsheet Set",
    "category": "Home",
    "price": 64.00,
    "rating": 4.5,
    "stock": 13,
    "image": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=500&auto=format&fit=crop",
    "description": "Soft 400-thread-count sheet set including pillowcases."
  },
  {
    "name": "Non-Stick Ceramic Cookware Set",
    "category": "Home",
    "price": 98.00,
    "rating": 4.4,
    "stock": 10,
    "image": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=500&auto=format&fit=crop",
    "description": "10-piece kitchen pots and pans set with glass lids."
  },
  {
    "name": "Essential Oil Aroma Diffuser",
    "category": "Home",
    "price": 27.00,
    "rating": 4.3,
    "stock": 31,
    "image": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=500&auto=format&fit=crop",
    "description": "Ultrasonic cool mist humidifier with LED mood lights."
  },
  {
    "name": "Soft Microfiber Bath Towel Set",
    "category": "Home",
    "price": 29.50,
    "rating": 4.6,
    "stock": 24,
    "image": "https://images.unsplash.com/photo-1616627547584-bf28cee262db?q=80&w=500&auto=format&fit=crop",
    "description": "Quick-dry highly absorbent 4-piece bath towels."
  },
  {
    "name": "Minimalist Indoor Wall Clock",
    "category": "Home",
    "price": 19.99,
    "rating": 4.1,
    "stock": 38,
    "image": "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=500&auto=format&fit=crop",
    "description": "Silent non-ticking 12-inch modern wall clock."
  },
  {
    "name": "Air Purifier with HEPA Filter",
    "category": "Home",
    "price": 89.00,
    "rating": 4.8,
    "stock": 7,
    "image": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?q=80&w=500&auto=format&fit=crop",
    "description": "Filters dust, allergens, and odors for cleaner indoor air."
  },
  {
    "name": "Wooden Food Serving Tray",
    "category": "Home",
    "price": 21.00,
    "rating": 4.4,
    "stock": 22,
    "image": "https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=500&auto=format&fit=crop",
    "description": "Rustic bamboo serving platter with built-in handles."
  },
  {
    "name": "Organic Dark Roast Coffee Beans",
    "category": "Grocery",
    "price": 16.50,
    "rating": 4.8,
    "stock": 45,
    "image": "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=500&auto=format&fit=crop",
    "description": "1lb bag of rich Arabica dark roast whole coffee beans."
  },
  {
    "name": "Raw Unfiltered Wildflower Honey",
    "category": "Grocery",
    "price": 14.00,
    "rating": 4.9,
    "stock": 30,
    "image": "https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=500&auto=format&fit=crop",
    "description": "Pure natural honey packed with nutrients and antioxidants."
  },
  {
    "name": "Extra Virgin Olive Oil 1L",
    "category": "Grocery",
    "price": 19.99,
    "rating": 4.7,
    "stock": 28,
    "image": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=500&auto=format&fit=crop",
    "description": "Cold-pressed premium extra virgin olive oil."
  },
  {
    "name": "Organic Almond Milk 1L Pack",
    "category": "Grocery",
    "price": 4.50,
    "rating": 4.5,
    "stock": 60,
    "image": "https://images.unsplash.com/photo-1563636619-e9143da7973b?q=80&w=500&auto=format&fit=crop",
    "description": "Unsweetened plant-based dairy alternative."
  },
  {
    "name": "Artisanal Whole Wheat Pasta",
    "category": "Grocery",
    "price": 3.80,
    "rating": 4.3,
    "stock": 70,
    "image": "https://images.unsplash.com/photo-1551462147-ff29053bfc14?q=80&w=500&auto=format&fit=crop",
    "description": "High-fiber traditional Italian pasta made from durum wheat."
  },
  {
    "name": "Assorted Mixed Nuts & Dried Fruits",
    "category": "Grocery",
    "price": 15.00,
    "rating": 4.6,
    "stock": 35,
    "image": "https://images.unsplash.com/photo-1536591375315-198816881912?q=80&w=500&auto=format&fit=crop",
    "description": "Healthy energy mix containing almonds, walnuts, and raisins."
  },
  {
    "name": "Dark Chocolate 85% Cocoa",
    "category": "Grocery",
    "price": 5.20,
    "rating": 4.8,
    "stock": 50,
    "image": "https://images.unsplash.com/photo-1548907040-4baa42d10919?q=80&w=500&auto=format&fit=crop",
    "description": "Rich gourmet dark chocolate bar with low sugar content."
  },
  {
    "name": "Himalayan Pink Rock Salt",
    "category": "Grocery",
    "price": 6.50,
    "rating": 4.7,
    "stock": 40,
    "image": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=500&auto=format&fit=crop",
    "description": "100% natural mineral-rich pink salt grinder refill."
  },
  {
    "name": "Gluten-Free Rolled Oats",
    "category": "Grocery",
    "price": 7.00,
    "rating": 4.4,
    "stock": 45,
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=500&auto=format&fit=crop",
    "description": "Whole grain oats perfect for healthy breakfast porridge."
  },
  {
    "name": "Organic Peanut Butter Smooth",
    "category": "Grocery",
    "price": 8.50,
    "rating": 4.6,
    "stock": 32,
    "image": "https://images.unsplash.com/photo-1588600030303-90d2358bc16a?q=80&w=500&auto=format&fit=crop",
    "description": "No added sugar or palm oil, made purely from roasted peanuts."
  }

  
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    await Product.deleteMany({});
    console.log("Old products deleted");
    await Product.insertMany(products);
    console.log(`${products.length} products inserted successfully`);
    await mongoose.connection.close();
    console.log("MongoDB connection closed");
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seedDatabase();