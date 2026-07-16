import { useEffect, useState } from "react";
import api from "../services/api";

function AdminExercises() {
  const [exercises, setExercises] = useState([]);

  const [form, setForm] = useState({
    category: "",
    name: "",
    sets: "",
    reps: "",
    difficulty: "Beginner",
    description: "",
  });

  useEffect(() => {
    loadExercises();
  }, []);

  const loadExercises = async () => {
    try {
      const res = await api.get("/exercises", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setExercises(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addExercise = async (e) => {
    e.preventDefault();

    try {
      await api.post("/exercises", form, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      alert("Exercise Added");

      setForm({
        category: "",
        name: "",
        sets: "",
        reps: "",
        difficulty: "Beginner",
        description: "",
      });

      loadExercises();
    } catch (err) {
      alert("Failed to add exercise");
    }
  };

  const deleteExercise = async (id) => {
    if (!window.confirm("Delete this exercise?")) return;

    await api.delete(`/exercises/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    loadExercises();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">👨‍💼 Admin Exercise Management</h2>

      <form onSubmit={addExercise} className="card p-4 shadow mb-5">

        <input
          className="form-control mb-3"
          placeholder="Exercise Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <select
          className="form-select mb-3"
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
          <option>Biceps</option>
          <option>Triceps</option>
          <option>Abs</option>
          <option>Cardio</option>
        </select>

        <input
          className="form-control mb-3"
          placeholder="Sets"
          name="sets"
          type="number"
          value={form.sets}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          placeholder="Reps"
          name="reps"
          type="number"
          value={form.reps}
          onChange={handleChange}
        />

        <select
          className="form-select mb-3"
          name="difficulty"
          value={form.difficulty}
          onChange={handleChange}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <textarea
          className="form-control mb-3"
          placeholder="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
        />

        <button className="btn btn-primary">
          ➕ Add Exercise
        </button>
      </form>

      <div className="row">
        {exercises.map((exercise) => (
          <div className="col-md-4 mb-4" key={exercise._id}>
            <div className="card shadow">
              <div className="card-body">

                <h5>{exercise.name}</h5>

                <p>
                  <strong>{exercise.category}</strong>
                </p>

                <p>
                  {exercise.sets} Sets × {exercise.reps} Reps
                </p>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteExercise(exercise._id)}
                >
                  Delete
                </button>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminExercises;