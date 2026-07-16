const User = require("../models/User");

const adminMiddleware = async (req, res, next) => {
  try {
    console.log("Logged In User ID:", req.user.id);

    const user = await User.findById(req.user.id);

    console.log("Database User:", user);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access only",
      });
    }

    next();
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = adminMiddleware;