import { useState } from "react";
import axios from "axios";

function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);

  const calculateBMI = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/bmi", {
        height: Number(height),
        weight: Number(weight),
      });
      setResult(res.data);
    } catch (err) {
      alert("BMI calculation failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>BMI Calculator</h2>

      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <br /><br />

      <button onClick={calculateBMI}>Calculate BMI</button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>BMI: {result.bmi}</h3>
          <h3>Status: {result.status}</h3>
        </div>
      )}
    </div>
  );
}

export default BMICalculator;