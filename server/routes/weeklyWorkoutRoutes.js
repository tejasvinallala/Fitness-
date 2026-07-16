const express = require("express");
const router = express.Router();

const {
  getWeeklyWorkouts,
  getWeeklyWorkoutById,
  addWeeklyWorkout,
  updateWeeklyWorkout,
  deleteWeeklyWorkout,
} = require("../controllers/weeklyWorkoutController");

const authMiddleware = require("../middleware/authMiddleware");

// Get all weekly workouts
router.get("/", authMiddleware, getWeeklyWorkouts);

// Get workout by ID
router.get("/:id", authMiddleware, getWeeklyWorkoutById);

// Add weekly workout
router.post("/", authMiddleware, addWeeklyWorkout);

// Update weekly workout
router.put("/:id", authMiddleware, updateWeeklyWorkout);

// Delete weekly workout
router.delete("/:id", authMiddleware, deleteWeeklyWorkout);

module.exports = router;