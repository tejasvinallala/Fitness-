import { useState } from "react";
import Sidebar from "../components/Sidebar";

function CaloriesCalculator() {
  const [weight, setWeight] = useState("");
  const [duration, setDuration] = useState("");
  const [exercise, setExercise] = useState("Walking");
  const [calories, setCalories] = useState(null);

  const metValues = {
    Walking: 3.5,
    Running: 8,
    Cycling: 7.5,
    Swimming: 6,
    Yoga: 3,
    Chest: 6,
    Back: 6,
    Legs: 7,
    Shoulders: 5,
    Arms: 4.5,
    Cardio: 8,
  };

  const calculateCalories = () => {
    if (!weight || !duration) {
      alert("Please enter all fields.");
      return;
    }

    const met = metValues[exercise];
    const burned = ((met * Number(weight) * 3.5) / 200) * Number(duration);

    setCalories(burned.toFixed(2));
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container mt-4">
        <div className="card shadow p-4">
          <h2 className="text-center mb-4">
            🔥 Calories Burned Calculator
          </h2>

          <div className="mb-3">
            <label className="form-label">Weight (kg)</label>
            <input
              type="number"
              className="form-control"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Enter your weight"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Duration (minutes)</label>
            <input
              type="number"
              className="form-control"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="Enter workout duration"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Exercise</label>
            <select
              className="form-select"
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
            >
              <option>Walking</option>
              <option>Running</option>
              <option>Cycling</option>
              <option>Swimming</option>
              <option>Yoga</option>
              <option>Chest</option>
              <option>Back</option>
              <option>Legs</option>
              <option>Shoulders</option>
              <option>Arms</option>
              <option>Cardio</option>
            </select>
          </div>

          <button
            className="btn btn-primary w-100"
            onClick={calculateCalories}
          >
            Calculate Calories
          </button>

          {calories && (
            <div className="alert alert-success mt-4 text-center">
              <h4>🔥 Calories Burned</h4>
              <h2>{calories} kcal</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CaloriesCalculator;