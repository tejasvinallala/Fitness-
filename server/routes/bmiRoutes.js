const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  const { height, weight } = req.body;

  const h = height / 100;
  const bmi = (weight / (h * h)).toFixed(2);

  let status = "";

  if (bmi < 18.5) status = "Underweight";
  else if (bmi < 25) status = "Normal";
  else if (bmi < 30) status = "Overweight";
  else status = "Obese";

  res.json({ bmi, status });
});

module.exports = router;