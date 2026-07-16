import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function WorkoutCalendar() {
  const [date, setDate] = useState(new Date());
  const [plan, setPlan] = useState("");
  const [schedule, setSchedule] = useState(
    JSON.parse(localStorage.getItem("workoutSchedule")) || {}
  );

  const savePlan = () => {
    const key = date.toDateString();

    const updated = {
      ...schedule,
      [key]: plan,
    };

    setSchedule(updated);
    localStorage.setItem("workoutSchedule", JSON.stringify(updated));
    alert("Workout schedule saved!");
    setPlan("");
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-lg p-4">
        <h2 className="text-center mb-4">📅 Workout Calendar</h2>

        <Calendar onChange={setDate} value={date} />

        <div className="mt-4">
          <h5>{date.toDateString()}</h5>

          <input
            className="form-control mt-3"
            placeholder="Workout or Rest Day"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
          />

          <button
            className="btn btn-success mt-3"
            onClick={savePlan}
          >
            Save Plan
          </button>

          <hr />

          <h5>Today's Plan</h5>

          <div className="alert alert-info">
            {schedule[date.toDateString()] || "No workout planned."}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkoutCalendar;