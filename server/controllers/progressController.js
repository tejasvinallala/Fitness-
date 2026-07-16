const Workout = require("../models/Workout");
const WeeklyWorkout = require("../models/WeeklyWorkout");

const getProgress = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user.id });
    const weekly = await WeeklyWorkout.find({ user: req.user.id });

    const totalWorkouts = workouts.length + weekly.length;

    const completedWorkouts = [
      ...workouts,
      ...weekly,
    ].filter((w) => w.completed).length;

    const totalCalories = [...workouts, ...weekly].reduce(
      (sum, w) => sum + (w.calories || 0),
      0
    );

    const totalDuration = [...workouts, ...weekly].reduce(
      (sum, w) => sum + (w.duration || 0),
      0
    );

    const completionRate =
      totalWorkouts === 0
        ? 0
        : Math.round((completedWorkouts / totalWorkouts) * 100);

    res.json({
      totalWorkouts,
      completedWorkouts,
      totalCalories,
      totalDuration,
      completionRate,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
module.exports = { getProgress };