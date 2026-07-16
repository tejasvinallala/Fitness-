const express = require("express");
const router = express.Router();

const {
  getReminders,
  addReminder,
  deleteReminder,
} = require("../controllers/reminderController");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getReminders);
router.post("/", authMiddleware, addReminder);
router.delete("/:id", authMiddleware, deleteReminder);

module.exports = router;