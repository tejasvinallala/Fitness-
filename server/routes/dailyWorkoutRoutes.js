const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getDailyWorkouts,
  addDailyWorkout,
  completeWorkout,
} = require("../controllers/dailyWorkoutControllers");

// Get all daily workouts
router.get("/", authMiddleware, getDailyWorkouts);

// Add daily workout
router.post("/", authMiddleware, addDailyWorkout);

// Mark workout as completed
router.put("/:id/complete", authMiddleware, completeWorkout);

module.exports = router;