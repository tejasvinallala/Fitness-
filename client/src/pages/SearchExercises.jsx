import { useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";

function SearchExercises() {
  const exercises = [
    {
      id: 1,
      name: "Bench Press",
      category: "Chest",
      difficulty: "Intermediate",
      duration: "15 min",
      sets: "4 x 10",
    },
    {
      id: 2,
      name: "Push Up",
      category: "Chest",
      difficulty: "Beginner",
      duration: "10 min",
      sets: "3 x 15",
    },
    {
      id: 3,
      name: "Pull Up",
      category: "Back",
      difficulty: "Advanced",
      duration: "15 min",
      sets: "4 x 8",
    },
    {
      id: 4,
      name: "Deadlift",
      category: "Back",
      difficulty: "Advanced",
      duration: "20 min",
      sets: "5 x 5",
    },
    {
      id: 5,
      name: "Squats",
      category: "Legs",
      difficulty: "Intermediate",
      duration: "20 min",
      sets: "4 x 12",
    },
    {
      id: 6,
      name: "Lunges",
      category: "Legs",
      difficulty: "Beginner",
      duration: "15 min",
      sets: "3 x 12",
    },
    {
      id: 7,
      name: "Shoulder Press",
      category: "Shoulders",
      difficulty: "Intermediate",
      duration: "15 min",
      sets: "4 x 10",
    },
    {
      id: 8,
      name: "Bicep Curl",
      category: "Arms",
      difficulty: "Beginner",
      duration: "10 min",
      sets: "3 x 12",
    },
    {
      id: 9,
      name: "Running",
      category: "Cardio",
      difficulty: "Beginner",
      duration: "30 min",
      sets: "-",
    },
    {
      id: 10,
      name: "Cycling",
      category: "Cardio",
      difficulty: "Intermediate",
      duration: "30 min",
      sets: "-",
    },
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  const filteredExercises = useMemo(() => {
    return exercises.filter((exercise) => {
      const matchesSearch = exercise.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || exercise.category === category;

      const matchesDifficulty =
        difficulty === "All" || exercise.difficulty === difficulty;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [search, category, difficulty]);

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container mt-4">
        <h2 className="mb-4">🔍 Search & Filter Exercises</h2>

        <div className="card shadow p-4 mb-4">

          <div className="mb-3">
            <label className="form-label">Search Exercise</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter exercise name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Category</label>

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
                <option>Arms</option>
                <option>Cardio</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Difficulty</label>

              <select
                className="form-select"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option>All</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

          </div>
        </div>

        <div className="row">
          {filteredExercises.length > 0 ? (
            filteredExercises.map((exercise) => (
              <div className="col-md-6 col-lg-4 mb-4" key={exercise.id}>
                <div className="card shadow h-100">
                  <div className="card-body">
                    <h5 className="card-title">{exercise.name}</h5>

                    <p>
                      <strong>Category:</strong> {exercise.category}
                    </p>

                    <p>
                      <strong>Difficulty:</strong> {exercise.difficulty}
                    </p>

                    <p>
                      <strong>Duration:</strong> {exercise.duration}
                    </p>

                    <p>
                      <strong>Sets/Reps:</strong> {exercise.sets}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="alert alert-warning">
              No exercises found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchExercises;