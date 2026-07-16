import { useEffect, useState } from "react";

function SleepTracker() {
  const [hours, setHours] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("sleepHistory")) || [];
    setHistory(data);
  }, []);

  const saveSleep = () => {
    if (!hours) return;

    const newEntry = {
      date: new Date().toLocaleDateString(),
      hours,
    };

    const updated = [newEntry, ...history];

    setHistory(updated);
    localStorage.setItem("sleepHistory", JSON.stringify(updated));
    setHours("");
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-lg p-4">
        <h2 className="text-center mb-4">😴 Sleep Tracker</h2>

        <div className="mb-3">
          <label className="form-label">Hours Slept</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter hours"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
        </div>

        <button
          className="btn btn-primary w-100"
          onClick={saveSleep}
        >
          Save Sleep Record
        </button>

        <hr />

        <h4>Sleep History</h4>

        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>Date</th>
              <th>Hours Slept</th>
            </tr>
          </thead>

          <tbody>
            {history.map((item, index) => (
              <tr key={index}>
                <td>{item.date}</td>
                <td>{item.hours} hrs</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SleepTracker;