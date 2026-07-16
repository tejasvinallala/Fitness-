const WeeklyWorkout = require("../models/WeeklyWorkout");

// Get all weekly workouts
const getWeeklyWorkouts = async (req, res) => {
  try {
    const workouts = await WeeklyWorkout.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(workouts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get workout by ID
const getWeeklyWorkoutById = async (req, res) => {
  try {
    const workout = await WeeklyWorkout.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found",
      });
    }

    res.status(200).json(workout);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add weekly workout
const addWeeklyWorkout = async (req, res) => {
  try {
    const workout = await WeeklyWorkout.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json(workout);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update weekly workout
const updateWeeklyWorkout = async (req, res) => {
  try {
    const workout = await WeeklyWorkout.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      { new: true }
    );

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found",
      });
    }

    res.status(200).json(workout);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete weekly workout
const deleteWeeklyWorkout = async (req, res) => {
  try {
    const workout = await WeeklyWorkout.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found",
      });
    }

    res.status(200).json({
      message: "Workout deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getWeeklyWorkouts,
  getWeeklyWorkoutById,
  addWeeklyWorkout,
  updateWeeklyWorkout,
  deleteWeeklyWorkout,
};