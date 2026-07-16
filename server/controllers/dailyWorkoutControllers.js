const DailyWorkout = require("../models/DailyWorkout");

// Get all daily workouts
exports.getDailyWorkouts = async (req, res) => {
  try {
    const workouts = await DailyWorkout.find({
      user: req.user.id,
    });

    res.json(workouts);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.addDailyWorkout = async (req, res) => {
  try {
    console.log("Request Body:", req.body);
    console.log("User:", req.user);

    const workout = await DailyWorkout.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json(workout);
  } catch (err) {
    console.error("Daily Workout Error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Mark completed
exports.completeWorkout = async (req, res) => {
  try {
    const workout = await DailyWorkout.findByIdAndUpdate(
      req.params.id,
      {
        completed: true,
      },
      {
        new: true,
      }
    );

    res.json(workout);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};