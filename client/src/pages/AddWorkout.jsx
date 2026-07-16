import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddWorkout() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    exercise: "",
    category: "",
    duration: "",
    calories: "",
    completed: false,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await api.post("/workouts", form);

      alert("Workout Added Successfully");

      navigate("/workout-history");

    } catch (err) {
      alert(err.response?.data?.message || "Failed to add workout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Add Workout</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Exercise Name</label>
              <input
                type="text"
                className="form-control"
                name="exercise"
                value={form.exercise}
                onChange={handleChange}
                placeholder="Example: Bench Press"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option>Chest</option>
                <option>Back</option>
                <option>Legs</option>
                <option>Shoulders</option>
                <option>Arms</option>
                <option>Abs</option>
                <option>Cardio</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Duration (Minutes)</label>
              <input
                type="number"
                className="form-control"
                name="duration"
                value={form.duration}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Calories Burned</label>
              <input
                type="number"
                className="form-control"
                name="calories"
                value={form.calories}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-check mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                name="completed"
                checked={form.completed}
                onChange={handleChange}
              />

              <label className="form-check-label">
                Workout Completed
              </label>
            </div>

            <button
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Workout"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default AddWorkout;