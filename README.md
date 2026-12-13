# BMI Calculator (Node.js + Express)

A simple BMI calculator web application created for Assignment 1.

## Requirements
- Node.js (LTS version recommended)
- npm (installed together with Node.js)

## Run the project

1. Open a terminal in this project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. Open this address in your browser:

   http://localhost:3000

For development with automatic restart (supported by recent Node.js versions):

```bash
npm run dev
```

## Routes

- `GET /` — serves the HTML form from `public/index.html`.
- `POST /calculate-bmi` — accepts `weight` (kg) and `height` (m), calculates BMI and returns JSON.

Example POST body:

```json
{
  "weight": 65,
  "height": 1.75
}
```

## Project structure

```text
bmi-calculator/
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── routes/
│   └── bmiRoutes.js
├── utils/
│   └── bmiCalculator.js
├── package.json
├── server.js
└── README.md
```

## BMI formula

`BMI = weight (kg) / height (m)²`

Category cut-offs follow the assignment's thresholds: underweight below 18.5, normal from 18.5, overweight from 25, and obese from 30. The implementation uses continuous boundaries at 18.5, 25, and 30 so every numeric result receives a category.
