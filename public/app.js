const form = document.getElementById("bmi-form");
const errorBox = document.getElementById("error");
const resultBox = document.getElementById("result");
const bmiValue = document.getElementById("bmi-value");
const category = document.getElementById("category");
const resultMessage = document.getElementById("result-message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  errorBox.hidden = true;
  resultBox.hidden = true;

  const formData = new FormData(form);
  const weight = Number(formData.get("weight"));
  const height = Number(formData.get("height"));

  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    showError("Weight and height must be positive numbers.");
    return;
  }

  try {
    const response = await fetch("/calculate-bmi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weight, height })
    });

    const data = await response.json();

    if (!response.ok) {
      showError(data.error || "Something went wrong. Please try again.");
      return;
    }

    bmiValue.textContent = data.bmi;
    category.textContent = data.category;
    resultMessage.textContent = data.message;

    resultBox.className = "result";
    if (data.category === "Underweight") resultBox.classList.add("underweight");
    if (data.category === "Normal weight") resultBox.classList.add("normal");
    if (data.category === "Overweight") resultBox.classList.add("overweight");
    if (data.category === "Obese") resultBox.classList.add("obese");

    resultBox.hidden = false;
  } catch (error) {
    showError("Could not connect to the server. Make sure the Node.js server is running.");
  }
});

function showError(message) {
  errorBox.textContent = message;
  errorBox.hidden = false;
}
