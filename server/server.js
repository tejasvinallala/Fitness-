require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const workoutRoutes = require("./routes/workoutRoutes");
const bmiRoutes = require("./routes/bmiRoutes");
const profileRoutes = require("./routes/profileRoutes");
const dailyWorkoutRoutes = require("./routes/dailyWorkoutRoutes");
const weeklyWorkoutRoutes = require("./routes/weeklyWorkoutRoutes");
const exerciseRoutes = require("./routes/exerciseRoutes");
const waterRoutes = require("./routes/waterRoutes");
const adminRoutes = require("./routes/adminRoutes");
const progressRoute = require("./routes/progressRoutes");
const reminderRoutes = require("./routes/reminderRoutes");


const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/bmi", bmiRoutes);

app.use("/api/workouts", workoutRoutes);
app.use("/api/dailyworkout", dailyWorkoutRoutes);
app.use("/api/weeklyworkout", weeklyWorkoutRoutes);

app.use("/api/exercises", exerciseRoutes);
app.use("/api/water", waterRoutes);

app.use("/api/admin", adminRoutes);
app.use("/api/progress", progressRoute);
app.use("/api/reminders", reminderRoutes);

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to FitTrack API 🚀",
  });
});

// 404 Route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});