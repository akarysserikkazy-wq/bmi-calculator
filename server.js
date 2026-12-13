const express = require('express');

const app = express();
const PORT = 3000;

// Middleware:
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));


function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}


function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight', css: 'underweight' };
  if (bmi < 25) return { name: 'Normal weight', css: 'normal' };
  if (bmi < 30) return { name: 'Overweight', css: 'overweight' };
  return { name: 'Obese', css: 'obese' };
}


function renderPage({ result, error, weight = '', height = '' } = {}) {
  let message = '';

  if (error) {
    message = `<div class="message error">${error}</div>`;
  } else if (result) {
    message = `
      <div class="message ${result.css}">
        <p class="bmi-value">Your BMI: ${result.bmi}</p>
        <p>Category: <strong>${result.name}</strong></p>
      </div>`;
  }

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>BMI Calculator</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="container">
        <h1>BMI Calculator</h1>
        <form action="/calculate-bmi" method="POST">
          <label for="weight">Weight (kg)</label>
          <input type="number" id="weight" name="weight" step="any" placeholder="e.g. 70"
                 value="${escapeHtml(weight)}" onfocus="this.select()" onclick="this.select()" required>

          <label for="height">Height (m)</label>
          <input type="number" id="height" name="height" step="any" placeholder="e.g. 1.75"
                 value="${escapeHtml(height)}" onfocus="this.select()" onclick="this.select()" required>

          <button type="submit">Calculate</button>
        </form>
        ${message}
      </div>
    </body>
    </html>
  `;
}

// GET
app.get('/', (req, res) => {
  res.send(renderPage());
});

// POST 
app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  
  const isValid =
    req.body.weight !== undefined && req.body.weight !== '' &&
    req.body.height !== undefined && req.body.height !== '' &&
    Number.isFinite(weight) && Number.isFinite(height) &&
    weight > 0 && height > 0;

  if (!isValid) {
    return res.status(400).send(
      renderPage({
        error: 'Please enter valid positive numbers for weight and height.',
        weight: req.body.weight,
        height: req.body.height,
      })
    );
  }

  const bmi = weight / (height * height);
  const category = getCategory(bmi);

  res.send(
    renderPage({
      result: { bmi: bmi.toFixed(1), ...category },
      weight: req.body.weight,
      height: req.body.height,
    })
  );
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});