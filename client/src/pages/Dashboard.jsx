import Sidebar from "../components/Sidebar";
import SummaryCards from "../components/SummaryCards";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">

        {/* Welcome */}
        <div className="card shadow mb-4">
          <div className="card-body">
            <h2>👋 Welcome {user?.name || "User"}!</h2>
            <p className="text-muted">
              Stay consistent and achieve your fitness goals.
            </p>
          </div>
        </div>

        {/* Summary Cards */}
        <SummaryCards />

        {/* Today's Workout */}
        <div className="card shadow mt-4">
          <div className="card-body">
            <h3>🏋 Today's Workout</h3>

            <ul className="list-group mt-3">
              <li className="list-group-item">
                ✅ Warm Up - 10 Minutes
              </li>

              <li className="list-group-item">
                💪 Push Ups - 3 × 15
              </li>

              <li className="list-group-item">
                🏋 Squats - 3 × 20
              </li>

              <li className="list-group-item">
                🔥 Plank - 60 Seconds
              </li>

              <li className="list-group-item">
                🚶 Stretching - 10 Minutes
              </li>
            </ul>
          </div>
        </div>

        {/* Progress */}
        <div className="row mt-4">

          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-body text-center">
                <h4>💧 Water Intake</h4>

                <h2>7 / 8 Glasses</h2>

                <div className="progress">
                  <div
                    className="progress-bar"
                    style={{ width: "87%" }}
                  >
                    87%
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-body text-center">
                <h4>🔥 Calories Burned</h4>

                <h2>680 kcal</h2>

                <div className="progress">
                  <div
                    className="progress-bar bg-danger"
                    style={{ width: "68%" }}
                  >
                    680
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Fitness Goal */}
        <div className="card shadow mt-4">
          <div className="card-body">
            <h3>🎯 Current Goal</h3>

            <h5 className="text-success">
              Lose 5 kg in 3 Months
            </h5>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card shadow mt-4 mb-5">
          <div className="card-body">

            <h3>⚡ Quick Actions</h3>

            <div className="row mt-3">

              <div className="col-md-3 mb-3">
                <Link
                  to="/add-workout"
                  className="btn btn-primary w-100"
                >
                  ➕ Add Workout
                </Link>
              </div>

              <div className="col-md-3 mb-3">
                <Link
                  to="/bmi"
                  className="btn btn-success w-100"
                >
                  📏 BMI Calculator
                </Link>
              </div>

              <div className="col-md-3 mb-3">
                <Link
                  to="/water"
                  className="btn btn-info w-100"
                >
                  💧 Water Tracker
                </Link>
              </div>

              <div className="col-md-3 mb-3">
                <Link
                  to="/analytics"
                  className="btn btn-warning w-100"
                >
                  📊 Analytics
                </Link>
              </div>

            </div>
          
          </div>
        </div>
      <Footer />
      </div>
    </div>
    
  );
}


export default Dashboard;