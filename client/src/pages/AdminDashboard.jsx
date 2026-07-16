import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const usersRes = await api.get("/admin/users");
      const workoutsRes = await api.get("/admin/workouts");

      setUsers(usersRes.data);
      setWorkouts(workoutsRes.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-4">

      <h2 className="mb-4">👨‍💼 Admin Dashboard</h2>

      <div className="row">

        <div className="col-md-4">
          <div className="card shadow text-center p-3">
            <h4>Total Users</h4>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow text-center p-3">
            <h4>Total Workouts</h4>
            <h2>{workouts.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow text-center p-3">
            <h4>Completed Workouts</h4>
            <h2>
              {
                workouts.filter(
                  (workout) => workout.completed
                ).length
              }
            </h2>
          </div>
        </div>

      </div>

      <div className="card shadow mt-4">

        <div className="card-header">
          <h4>Users</h4>
        </div>

        <div className="table-responsive">

          <table className="table table-bordered">

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>

              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      <div className="card shadow mt-4">

        <div className="card-header">
          <h4>Workouts</h4>
        </div>

        <div className="table-responsive">

          <table className="table table-bordered">

            <thead>
              <tr>
                <th>Exercise</th>
                <th>Category</th>
                <th>Duration</th>
                <th>Calories</th>
              </tr>
            </thead>

            <tbody>

              {workouts.map((workout) => (
                <tr key={workout._id}>
                  <td>{workout.exercise}</td>
                  <td>{workout.category}</td>
                  <td>{workout.duration}</td>
                  <td>{workout.calories}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;