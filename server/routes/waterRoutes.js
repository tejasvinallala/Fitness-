const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getWater,
  addWater,
  resetWater,
} = require("../controllers/waterController");

// Get today's water intake
router.get("/", authMiddleware, getWater);

// Add water (250ml, 500ml, etc.)
router.put("/add", authMiddleware, addWater);

// Reset water intake
router.put("/reset", authMiddleware, resetWater);

module.exports = router;