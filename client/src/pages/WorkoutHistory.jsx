import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function WorkoutHistory() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      const res = await api.get("/workouts");
      setWorkouts(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load workouts");
    } finally {
      setLoading(false);
    }
  };

  const deleteWorkout = async (id) => {
    if (!window.confirm("Delete this workout?")) return;

    try {
      await api.delete(`/workouts/${id}`);
      fetchWorkouts();
    } catch (err) {
      alert("Failed to delete workout");
    }
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <h4>Loading...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Workout History</h2>

        <Link
          to="/add-workout"
          className="btn btn-primary"
        >
          + Add Workout
        </Link>
      </div>

      <div className="card shadow">

        <div className="table-responsive">

          <table className="table table-striped table-hover mb-0">

            <thead className="table-dark">
              <tr>
                <th>Exercise</th>
                <th>Category</th>
                <th>Duration</th>
                <th>Calories</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {workouts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">
                    No workouts found.
                  </td>
                </tr>
              ) : (
                workouts.map((workout) => (
                  <tr key={workout._id}>
                    <td>{workout.exercise}</td>

                    <td>{workout.category}</td>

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
                      <Link
                        to={`/edit-workout/${workout._id}`}
                        className="btn btn-warning btn-sm me-2"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteWorkout(workout._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default WorkoutHistory;