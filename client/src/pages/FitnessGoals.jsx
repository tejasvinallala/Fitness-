import { useState } from "react";

function FitnessGoals() {
  const [goal, setGoal] = useState({
    workouts: "",
    water: "",
    weight: "",
  });

  const handleChange = (e) => {
    setGoal({
      ...goal,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    localStorage.setItem("fitnessGoal", JSON.stringify(goal));
    alert("Goals saved successfully!");
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-lg p-4">
        <h2 className="text-center mb-4">🎯 Fitness Goals</h2>

        <div className="mb-3">
          <label className="form-label">Weekly Workout Goal</label>
          <input
            type="number"
            className="form-control"
            name="workouts"
            value={goal.workouts}
            onChange={handleChange}
            placeholder="e.g. 5"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Daily Water Goal (ml)</label>
          <input
            type="number"
            className="form-control"
            name="water"
            value={goal.water}
            onChange={handleChange}
            placeholder="e.g. 3000"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Target Weight (kg)</label>
          <input
            type="number"
            className="form-control"
            name="weight"
            value={goal.weight}
            onChange={handleChange}
            placeholder="e.g. 65"
          />
        </div>

        <button
          className="btn btn-success w-100"
          onClick={handleSave}
        >
          💾 Save Goals
        </button>
      </div>
    </div>
  );
}

export default FitnessGoals;