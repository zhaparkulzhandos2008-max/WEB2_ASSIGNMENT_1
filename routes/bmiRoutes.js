const express = require("express");
const { calculateBMI, getBMICategory } = require("../utils/bmiCalculator");

const router = express.Router();

// GET / is served automatically from public/index.html by express.static.

router.post("/calculate-bmi", (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  if (
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0
  ) {
    return res.status(400).json({
      error: "Please enter a valid positive number for both weight and height."
    });
  }

  const bmi = calculateBMI(weight, height);
  const category = getBMICategory(bmi);

  return res.json({
    bmi: bmi.toFixed(1),
    category,
    message: `Your BMI is ${bmi.toFixed(1)}. Category: ${category}.`
  });
});

module.exports = router;
