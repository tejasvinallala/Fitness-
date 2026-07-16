import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import BMICalculator from "./pages/BMICalculator";
import AddWorkout from "./pages/AddWorkout";
import WorkoutHistory from "./pages/WorkoutHistory";
import EditWorkout from "./pages/EditWorkout";
import DailyWorkout from "./pages/DailyWorkout";
import WeeklyWorkout from "./pages/WeeklyWorkout";
import ExerciseCategories from "./pages/ExerciseCategories";
import Analytics from "./pages/Analytics";
import FitnessGoals from "./pages/FitnessGoals";
import DietSuggestions from "./pages/DietSuggestions";
import SleepTracker from "./pages/SleepTracker";
import WorkoutCalendar from "./pages/WorkoutCalendar";
import Reminder from "./pages/Reminder";
import AdminDashboard from "./pages/AdminDashboard";
import AdminExercises from "./pages/AdminExercises";
import WaterTracker from "./pages/WaterTracker";
import CaloriesCalculator from "./pages/CaloriesCalculator";
import SearchExercises from "./pages/SearchExercises";
import RestDayPlanner from "./pages/RestDayPlanner";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";



function App() {
  return (
    <BrowserRouter>
      <Routes>

        
        <Route path="/" element={<NotFound />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /> </ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /> </ProtectedRoute>} />
        <Route path="/bmi" element={<BMICalculator />} />
        <Route path="/add-workout" element={<ProtectedRoute><AddWorkout /> </ProtectedRoute>} />
        <Route path="/workout-history" element={<WorkoutHistory />} />
        <Route path="/edit-workout/:id" element={<EditWorkout />} />
        <Route path="/daily-workout" element={<DailyWorkout />} />
        <Route path="/weekly-workout" element={<WeeklyWorkout />} />
        <Route path="/exercise-categories"element={<ExerciseCategories />}/>
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/goals" element={<FitnessGoals />} />
        <Route path="/diet" element={<DietSuggestions />} />
        <Route path="/sleep" element={<SleepTracker />} />
        <Route path="/calendar" element={<WorkoutCalendar />} />
        <Route path="/reminder" element={<Reminder />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin-exercises" element={<AdminExercises />} />
        <Route path="*" element={<Login />} />
        <Route path="/water" element={<WaterTracker />} />
        <Route path="/calories" element={<CaloriesCalculator />} />
        <Route path="/search-exercises" element={<SearchExercises />} />
        <Route path="/rest-day" element={<RestDayPlanner />} />
        
      
        


      </Routes>
    </BrowserRouter>
  );
}

export default App;