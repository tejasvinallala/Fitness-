import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function DailyWorkout() {
  const [workouts, setWorkouts] = useState([]);

  const [form, setForm] = useState({
    day: "Monday",
    exercise: "",
    category: "Chest",
    sets: "",
    reps: "",
    duration: "",
    calories: "",
    completed: false,
  });

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      const res = await api.get("/dailyworkout");
      setWorkouts(res.data);
    } catch (err) {
      console.log(err);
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

    console.log(form);

    try {
      await api.post("/dailyworkout", form);

      alert("Daily Workout Added Successfully");

      setForm({
        day: "Monday",
        exercise: "",
        category: "Chest",
        sets: "",
        reps: "",
        duration: "",
        calories: "",
        completed: false,
      });

      fetchWorkouts();
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Failed to add workout");
    }
  };

  const deleteWorkout = async (id) => {
    try {
      await api.delete(`/dailyworkout/${id}`);
      fetchWorkouts();
    } catch (err) {
      alert("Delete Failed");
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container mt-4">

        <h2 className="mb-4">📅 Daily Workout Plan</h2>

        <div className="card shadow p-4 mb-4">

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-3 mb-3">
                <label>Day</label>

                <select
                  className="form-control"
                  name="day"
                  value={form.day}
                  onChange={handleChange}
                >
                  <option>Monday</option>
                  <option>Tuesday</option>
                  <option>Wednesday</option>
                  <option>Thursday</option>
                  <option>Friday</option>
                  <option>Saturday</option>
                  <option>Sunday</option>
                </select>
              </div>

              <div className="col-md-3 mb-3">
                <label>Exercise</label>

                <input
                  type="text"
                  className="form-control"
                  name="exercise"
                  value={form.exercise}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3 mb-3">
                <label>Category</label>

                <select
                  className="form-control"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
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

              <div className="col-md-3 mb-3">
                <label>Sets</label>

                <input
                  type="number"
                  className="form-control"
                  name="sets"
                  value={form.sets}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3 mb-3">
                <label>Reps</label>

                <input
                  type="number"
                  className="form-control"
                  name="reps"
                  value={form.reps}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3 mb-3">
                <label>Duration (min)</label>

                <input
                  type="number"
                  className="form-control"
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3 mb-3">
                <label>Calories</label>

                <input
                  type="number"
                  className="form-control"
                  name="calories"
                  value={form.calories}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3 mb-3 d-flex align-items-center">
                <input
                  type="checkbox"
                  className="form-check-input me-2"
                  name="completed"
                  checked={form.completed}
                  onChange={handleChange}
                />

                <label>Completed</label>
              </div>

            </div>

            <button className="btn btn-primary">
              Add Daily Workout
            </button>
            </form>

        </div>

        <div className="card shadow">

          <div className="table-responsive">

            <table className="table table-bordered table-hover">

              <thead className="table-dark">
                <tr>
                  <th>Day</th>
                  <th>Exercise</th>
                  <th>Category</th>
                  <th>Sets</th>
                  <th>Reps</th>
                  <th>Duration</th>
                  <th>Calories</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {workouts.length > 0 ? (

                  workouts.map((workout) => (

                    <tr key={workout._id}>

                      <td>{workout.day}</td>
                      <td>{workout.exercise}</td>
                      <td>{workout.category}</td>
                      <td>{workout.sets}</td>
                      <td>{workout.reps}</td>
                      <td>{workout.duration} min</td>
                      <td>{workout.calories}</td>

                      <td>
                        {workout.completed ? (
                          <span className="badge bg-success">
                            Completed
                          </span>
                        ) : (
                          <span className="badge bg-warning text-dark">
                            Pending
                          </span>
                        )}
                      </td>

                      <td>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteWorkout(workout._id)}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="9" className="text-center">
                      No Daily Workouts Found
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DailyWorkout;