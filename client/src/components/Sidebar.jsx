import { Link, useLocation, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import {
  FaHome,
  FaUser,
  FaCalculator,
  FaDumbbell,
  FaHistory,
  FaCalendarAlt,
  FaChartBar,
  FaBullseye,
  FaAppleAlt,
  FaMoon,
  FaBell,
  FaUserShield,
  FaTint,
  FaFire,
  FaSearch,
  FaBed,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const user = JSON.parse(localStorage.getItem("user"));

  const menu = [
    { path: "/dashboard", icon: <FaHome />, label: "Dashboard" },
    { path: "/profile", icon: <FaUser />, label: "Profile" },
    { path: "/bmi", icon: <FaCalculator />, label: "BMI Calculator" },
    { path: "/add-workout", icon: <FaDumbbell />, label: "Add Workout" },
    { path: "/workout-history", icon: <FaHistory />, label: "Workout History" },
    { path: "/daily-workout", icon: <FaCalendarAlt />, label: "Daily Workout" },
    { path: "/weekly-workout", icon: <FaCalendarAlt />, label: "Weekly Workout" },
    { path: "/exercise-categories", icon: <FaDumbbell />, label: "Exercises" },
    { path: "/analytics", icon: <FaChartBar />, label: "Analytics" },
    { path: "/goals", icon: <FaBullseye />, label: "Fitness Goals" },
    { path: "/diet", icon: <FaAppleAlt />, label: "Diet Suggestions" },
    { path: "/sleep", icon: <FaMoon />, label: "Sleep Tracker" },
    { path: "/calendar", icon: <FaCalendarAlt />, label: "Workout Calendar" },
    { path: "/reminder", icon: <FaBell />, label: "Reminders" },
    { path: "/water", icon: <FaTint />, label: "Water Tracker" },
    { path: "/calories", icon: <FaFire />, label: "Calories Calculator" },
    { path: "/search-exercises", icon: <FaSearch />, label: "Search Exercises" },
    { path: "/rest-day", icon: <FaBed />, label: "Rest Day Planner" },
    { path: "/admin", icon: <FaUserShield />, label: "Admin Dashboard" },
    { path: "/admin-exercises", icon: <FaCog />, label: "Manage Exercises" },
  ];

  return (
    <div
      style={{
        width: "270px",
        minHeight: "100vh",
        background: "linear-gradient(180deg,#0f172a,#1e3a8a,#2563eb)",
        color: "white",
        position: "sticky",
        top: 0,
        overflowY: "auto",
      }}
      className="shadow-lg p-3"
    >
      <div className="text-center mb-4">
        <h2 className="fw-bold">🏋️ FitTrack</h2>
        <hr className="border-light" />

        <img
          src={
            user?.profileImage ||
            "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          }
          alt="Profile"
          width="80"
          height="80"
          className="rounded-circle border border-3 border-white"
        />

        <h5 className="mt-3">{user?.name || "User"}</h5>
        <small>{user?.email}</small>
      </div>

      {menu.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`d-flex align-items-center text-decoration-none mb-2 p-3 rounded ${
            location.pathname === item.path ? "bg-light text-dark" : "text-white"
          }`}
          style={{
            transition: "0.3s",
          }}
        >
          <span className="me-3">{item.icon}</span>
          {item.label}
        </Link>
      ))}

      <hr className="border-light mt-4" />

      <div className="mb-3">
        <ThemeToggle />
      </div>

      <button
        className="btn btn-danger w-100"
        onClick={logout}
      >
        <FaSignOutAlt className="me-2" />
        Logout
      </button>
    </div>
  );
}

export default Sidebar;