const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: [
        "Chest",
        "Back",
        "Legs",
        "Shoulders",
        "Biceps",
        "Triceps",
        "Abs",
        "Cardio",
      ],
    },
    name: {
      type: String,
      required: true,
    },
    sets: {
      type: Number,
      default: 3,
    },
    reps: {
      type: Number,
      default: 12,
    },
    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    description: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Exercise", exerciseSchema);