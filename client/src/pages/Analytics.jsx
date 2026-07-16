import { useEffect, useState } from "react";
import api from "../services/api";

function Analytics() {
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalCalories: 0,
    totalWater: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
  try {
    const workoutsRes = await api.get("/workouts");
    const waterRes = await api.get("/water");

    const workouts = workoutsRes.data;

    const calories = workouts.reduce(
      (sum, item) => sum + Number(item.calories || 0),
      0
    );

    setStats({
      totalWorkouts: workouts.length,
      totalCalories: calories,
      totalWater: Number (waterRes.data.consumed || 0),
    });
  } catch (err) {
    console.log(err);
  }
};

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">📊 Workout Analytics</h2>

      <div className="row">

        <div className="col-md-4 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Total Workouts</h5>
              <h2>{stats.totalWorkouts}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Calories Burned</h5>
              <h2>{stats.totalCalories}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Water Intake</h5>
              <h2>{stats.totalWater} ml</h2>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Analytics;