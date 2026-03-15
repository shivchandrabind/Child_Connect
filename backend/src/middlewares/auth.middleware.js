
// ✅ src/middlewares/auth.middleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const Child = require("../models/child.model");

async function authMiddleware(req, res, next) {
  let token = req.cookies.token;

  // Header se bhi token allow karenge
  if (!token && req.headers.authorization) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "please login first" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    let user = null;
    if (decoded.role === "user") {
      user = await User.findById(decoded.id);
    } else if (decoded.role === "child") {
      user = await Child.findById(decoded.id);
    }

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;       // ✅ Parent ya Child object
    req.role = decoded.role; // ✅ Role bhi pass karenge
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

module.exports = { authMiddleware };
