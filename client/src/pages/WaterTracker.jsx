import { useState } from "react";
import Sidebar from "../components/Sidebar";

function WaterTracker() {
  const [glasses, setGlasses] = useState(0);
  const target = 8;

  const addGlass = () => {
    if (glasses < target) {
      setGlasses(glasses + 1);
    }
  };

  const removeGlass = () => {
    if (glasses > 0) {
      setGlasses(glasses - 1);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container mt-5">
        <h2 className="mb-4">💧 Water Intake Tracker</h2>

        <div className="card p-4 shadow">
          <h4>Today's Water Intake</h4>

          <h1 className="text-primary">
            {glasses} / {target} Glasses
          </h1>

          <div className="progress my-3" style={{ height: "25px" }}>
            <div
              className="progress-bar"
              role="progressbar"
              style={{ width: `${(glasses / target) * 100}%` }}
            >
              {Math.round((glasses / target) * 100)}%
            </div>
          </div>

          <div className="mt-3">
            <button
              className="btn btn-success me-2"
              onClick={addGlass}
            >
              + Add Glass
            </button>

            <button
              className="btn btn-danger"
              onClick={removeGlass}
            >
              − Remove Glass
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WaterTracker;