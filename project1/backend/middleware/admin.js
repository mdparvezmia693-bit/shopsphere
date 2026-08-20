// middleware/admin.js
// Purpose: Must run AFTER auth.js (protect). Blocks the request if the
// logged-in user's role is not "admin". This is role-based authorization.

const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Forbidden: Admins only" });
  }
};

module.exports = admin;
