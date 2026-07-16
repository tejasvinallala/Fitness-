import { useState } from "react";

function DietSuggestions() {
  const [goal, setGoal] = useState("");

  const dietPlans = {
    "Weight Loss": [
      "🥣 Oats & Fruits",
      "🥗 Green Salad",
      "🍗 Grilled Chicken",
      "🥦 Steamed Vegetables",
      "🍎 Apple"
    ],
    "Weight Gain": [
      "🥛 Milk",
      "🍌 Banana",
      "🥜 Dry Fruits",
      "🍚 Rice",
      "🍳 Eggs"
    ],
    "Muscle Building": [
      "🍗 Chicken Breast",
      "🥚 Eggs",
      "🥛 Protein Shake",
      "🍚 Brown Rice",
      "🥦 Broccoli"
    ],
    "Fitness Maintenance": [
      "🥗 Mixed Salad",
      "🍎 Fruits",
      "🍞 Whole Wheat Bread",
      "🥛 Yogurt",
      "🥜 Nuts"
    ]
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-lg p-4">
        <h2 className="text-center mb-4">🍎 Diet & Food Suggestions</h2>

        <select
          className="form-select mb-4"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        >
          <option value="">Select Goal</option>
          <option>Weight Loss</option>
          <option>Weight Gain</option>
          <option>Muscle Building</option>
          <option>Fitness Maintenance</option>
        </select>

        {goal && (
          <>
            <h4>{goal} Diet Plan</h4>
            <ul className="list-group mt-3">
              {dietPlans[goal].map((item, index) => (
                <li key={index} className="list-group-item">
                  {item}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

export default DietSuggestions;