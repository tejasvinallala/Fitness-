import { useState } from "react";
import Sidebar from "../components/Sidebar";

function RestDayPlanner() {
  const [restDays, setRestDays] = useState([]);

  const weekDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const toggleDay = (day) => {
    if (restDays.includes(day)) {
      setRestDays(restDays.filter((d) => d !== day));
    } else {
      setRestDays([...restDays, day]);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container mt-4">
        <div className="card shadow p-4">
          <h2 className="text-center mb-4">
            🛌 Rest Day Planner
          </h2>

          <p className="text-center">
            Select your weekly rest days.
          </p>

          <div className="row">
            {weekDays.map((day) => (
              <div className="col-md-4 mb-3" key={day}>
                <button
                  className={`btn w-100 ${
                    restDays.includes(day)
                      ? "btn-success"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => toggleDay(day)}
                >
                  {day}
                </button>
              </div>
            ))}
          </div>

          <hr />

          <h4>Your Rest Days</h4>

          {restDays.length === 0 ? (
            <p>No rest days selected.</p>
          ) : (
            <ul className="list-group">
              {restDays.map((day) => (
                <li key={day} className="list-group-item">
                  💤 {day}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default RestDayPlanner;