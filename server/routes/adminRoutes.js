const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
  getUsers,
  getWorkouts,
  deleteUser,
  deleteWorkout,
} = require("../controllers/adminController");

// Users
router.get(
  "/users",
  authMiddleware,
  adminMiddleware,
  getUsers
);

router.delete(
  "/users/:id",
  authMiddleware,
  adminMiddleware,
  deleteUser
);

// Workouts
router.get(
  "/workouts",
  authMiddleware,
  adminMiddleware,
  getWorkouts
);

router.delete(
  "/workouts/:id",
  authMiddleware,
  adminMiddleware,
  deleteWorkout
);

module.exports = router;