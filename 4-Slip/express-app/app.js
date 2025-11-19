const express = require("express");
const path = require("path");

const app = express();

// -------------------------
// 1️⃣ MIDDLEWARES
// -------------------------

// Parse JSON and Form Data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML)
app.use(express.static(path.join(__dirname, "public")));

// -------------------------
// 2️⃣ VALIDATION MIDDLEWARE
// -------------------------
function validateUser(req, res, next) {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).send("Error: Name and Email are required!");
    }

    next(); // continue to route
}

// -------------------------
// 3️⃣ ROUTES
// -------------------------

// GET route for browser
app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "public/index.html"));
});

// POST route for form or JSON
app.post("/register", validateUser, (req, res) => {
    res.send(`
        <h2>Registration Successful!</h2>
        <p><strong>Name:</strong> ${req.body.name}</p>
        <p><strong>Email:</strong> ${req.body.email}</p>
        <a href="/register">Go Back</a>
    `);
});

// -------------------------
// 4️⃣ START SERVER
// -------------------------
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000/register");
});
