import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditWorkout() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    exercise: "",
    category: "",
    duration: "",
    calories: "",
    completed: false,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchWorkout();
  }, []);

  const fetchWorkout = async () => {
    try {
      const res = await api.get(`/workouts/${id}`);
      setForm(res.data);
    } catch (err) {
      alert("Failed to load workout");
    }
  };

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

      await api.put(`/workouts/${id}`, form);

      alert("Workout Updated Successfully");

      navigate("/workout-history");

    } catch (err) {
      alert(err.response?.data?.message || "Update Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-header bg-warning">
          <h3>Edit Workout</h3>
        </div>

        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label>Exercise Name</label>
              <input
                type="text"
                className="form-control"
                name="exercise"
                value={form.exercise}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label>Category</label>
              <select
                className="form-select"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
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
              <label>Duration (Minutes)</label>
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
              <label>Calories Burned</label>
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
                type="checkbox"
                className="form-check-input"
                name="completed"
                checked={form.completed}
                onChange={handleChange}
              />

              <label className="form-check-label">
                Workout Completed
              </label>
            </div>

            <button
              className="btn btn-success w-100"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Workout"}
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default EditWorkout;