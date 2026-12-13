# Assignment 1: BMI Calculator with Routing in Node.js

**Name:** Serikkazy Akarys
**Group:** SE-2514

## Objective

The goal of this assignment is to get familiar with server-side programming in Node.js: creating an Express server, routing, handling HTTP requests (GET and POST), parsing form data, server-side validation, and returning an HTML response. The result is a BMI (Body Mass Index) calculator web application.

## Tech Stack

- Node.js
- Express
- HTML + CSS (no frontend frameworks)

## Project Structure

```
bmi-calculator/
├── public/
│   └── style.css      # styles for the form and results
├── screenshots/       # screenshots for this report
├── .gitignore         # excludes node_modules
├── package.json
├── package-lock.json
├── server.js          # Express server, routes, validation, BMI logic
└── README.md
```

## How to Run

```bash
npm install
node server.js
```

Then open <http://localhost:3000> in the browser.

---

## Step 1: Create a new Node.js project

Node.js was installed from the official website (LTS version). The installation was verified with `node -v` and `npm -v`. Then the project folder `bmi-calculator` was created and initialized with `npm init -y`, and Express was installed with `npm install express`.

![Node and npm versions](screenshots/01-node-npm-versions.png)

![npm init and npm install express](screenshots/02-npm-init-install.png)

## Step 2: Create an Express Server

A basic Express server was created in `server.js`. It listens on port 3000 using `app.listen(3000)`, and a message is printed to the console when the server starts.

![Server running in the terminal](screenshots/04-server-running.png)

## Step 3: Middleware & Request Parsing

The built-in middleware `express.urlencoded({ extended: true })` was enabled, so data from POST form submissions is available in `req.body`. The middleware `express.static('public')` serves the CSS file.

![Middleware in server.js](screenshots/05-middleware-code.png)

## Step 4: Create the BMI Calculator Endpoint

Two routes were implemented:

- **GET /** renders an HTML form with weight (kg) and height (m) inputs.
- **POST /calculate-bmi** accepts the form data and calculates BMI.

**Server-side validation:** the server checks that both values are present, are finite numbers, and are strictly greater than 0. If the check fails, the server responds with status `400` and an error message, and the form is shown again with the entered values.

![GET / - empty form](screenshots/06-get-form.png)

![Validation error](screenshots/07-validation-error.png)

![Validation code in server.js](screenshots/08-validation-code.png)

## Step 5: Return the BMI Result

The BMI is calculated with the formula `BMI = weight (kg) / height² (m)`. Height is entered in meters (for example, 1.75). The category is determined as follows:

| BMI | Category |
|---|---|
| < 18.5 | Underweight |
| 18.5 – 24.9 | Normal weight |
| 25 – 29.9 | Overweight |
| ≥ 30 | Obese |

The conditions in the code use `< 25` and `< 30`, so values such as 24.95 do not fall outside of any category. The BMI value (rounded to one decimal place) and the category are displayed on the web page.

![BMI result](screenshots/09-result.png)

## Step 6: Enhance User Interface

A clean and responsive form was created with CSS (layout, input fields, button, hover and focus states). The result block is color-coded by category:

- Underweight: blue
- Normal weight: green
- Overweight: yellow
- Obese: red
- Invalid input: red error message

The entered values stay in the fields after submitting, and clicking on a field selects its whole content so it can be quickly replaced. User input is escaped before it is inserted into the HTML to prevent XSS.

**Underweight**

![Underweight](screenshots/10-underweight.png)

**Normal weight**

![Normal weight](screenshots/11-normal.png)

**Overweight**

![Overweight](screenshots/12-overweight.png)

**Obese**

![Obese](screenshots/13-obese.png)

**Responsive layout (mobile width)**

![Mobile view](screenshots/14-mobile.png)

---

## Summary

During this assignment I installed Node.js, created an Express server, and implemented routing with two endpoints (GET `/` and POST `/calculate-bmi`). I learned how the request-response cycle works, how form data is parsed with `express.urlencoded`, and why validation must be done on the server even if the HTML form has its own checks. I also practiced generating HTML on the server, styling the result depending on the BMI category, and keeping user input safe by escaping it. The main difficulties were running the project in the correct folder and remembering to restart the server after each change in the code.