import { useEffect, useState } from "react";
import api from "../services/api";

function ExerciseCategories() {
  const [exercises, setExercises] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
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

  const filtered = exercises.filter((item) => {
    const matchCategory =
      category === "All" || item.category === category;

    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  const badgeColor = (level) => {
    switch (level) {
      case "Beginner":
        return "success";
      case "Intermediate":
        return "warning";
      case "Advanced":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">
        🏋 Exercise Categories
      </h2>

      <div className="row mb-4">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search Exercise..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All</option>
            <option>Chest</option>
            <option>Back</option>
            <option>Legs</option>
            <option>Shoulders</option>
            <option>Biceps</option>
            <option>Triceps</option>
            <option>Abs</option>
            <option>Cardio</option>
          </select>
        </div>
      </div>

      <div className="row">
        {filtered.map((exercise) => (
          <div className="col-md-4 mb-4" key={exercise._id}>
            <div className="card shadow-lg h-100 border-0 rounded-4">
              <div className="card-body">

                <h4>{exercise.name}</h4>

                <span className="badge bg-primary">
                  {exercise.category}
                </span>

                <span
                  className={`badge bg-${badgeColor(
                    exercise.difficulty
                  )} ms-2`}
                >
                  {exercise.difficulty}
                </span>

                <hr />

                <p><strong>Sets:</strong> {exercise.sets}</p>
                <p><strong>Reps:</strong> {exercise.reps}</p>

                <p>{exercise.description}</p>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExerciseCategories;