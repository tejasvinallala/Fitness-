function SummaryCards() {
  return (
    <div className="row g-4">

      <div className="col-md-3">
        <div className="card summary-card shadow">
          <div className="card-body text-center">
            <h1>🏋️</h1>
            <h4>Workouts</h4>
            <h2>24</h2>
          </div>
        </div>
      </div>

      <div className="col-md-3">
        <div className="card summary-card shadow">
          <div className="card-body text-center">
            <h1>🔥</h1>
            <h4>Calories Burned</h4>
            <h2>1250</h2>
          </div>
        </div>
      </div>

      <div className="col-md-3">
        <div className="card summary-card shadow">
          <div className="card-body text-center">
            <h1>💧</h1>
            <h4>Water Intake</h4>
            <h2>7/8</h2>
          </div>
        </div>
      </div>

      <div className="col-md-3">
        <div className="card summary-card shadow">
          <div className="card-body text-center">
            <h1>📏</h1>
            <h4>BMI</h4>
            <h2>22.4</h2>
          </div>
        </div>
      </div>

    </div>
  );
}

export default SummaryCards;