// // server.js
// // Purpose: Entry point. Loads env vars, connects to DB, starts the HTTP server.

// const dotenv = require("dotenv");
// dotenv.config();

// const connectDB = require("./config/db");
// const app = require("./app");

// connectDB();

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });


// server.js
// Purpose: Entry point. Loads env vars, connects to DB, starts the HTTP server.

const dns = require("dns");

// MongoDB Atlas DNS fix
dns.setServers([
  "8.8.8.8",
  "8.8.4.4"
]);

const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");
const app = require("./app");

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
