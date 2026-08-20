// utils/generateToken.js
// Purpose: Creates a signed JWT containing the user's id and role.

const jwt = require("jsonwebtoken");

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

module.exports = generateToken;
