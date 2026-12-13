const express = require("express");
const path = require("path");
const bmiRoutes = require("./routes/bmiRoutes");

const app = express();
const PORT = 3000;

// Parse data sent from HTML forms and JSON requests.
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve files from the public folder.
app.use(express.static(path.join(__dirname, "public")));

// BMI routes.
app.use("/", bmiRoutes);

app.listen(PORT, () => {
  console.log(`BMI Calculator is running at http://localhost:${PORT}`);
});
