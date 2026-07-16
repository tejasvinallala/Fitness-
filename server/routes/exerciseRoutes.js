const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getExercises,
  getExerciseById,
  addExercise,
  updateExercise,
  deleteExercise,
} = require("../controllers/exerciseController");

// Get all exercises
router.get("/", authMiddleware, getExercises);

// Get exercise by ID
router.get("/:id", authMiddleware, getExerciseById);

// Add new exercise
router.post("/", authMiddleware, addExercise);

// Update exercise
router.put("/:id", authMiddleware, updateExercise);

// Delete exercise
router.delete("/:id", authMiddleware, deleteExercise);

module.exports = router;