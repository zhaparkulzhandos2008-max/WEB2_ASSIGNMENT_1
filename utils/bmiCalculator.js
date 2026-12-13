function calculateBMI(weightKg, heightMeters) {
  return weightKg / (heightMeters * heightMeters);
}

function getBMICategory(bmi) {
  // Continuous boundaries based on the assignment's category cut-offs.
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

module.exports = { calculateBMI, getBMICategory };
