const express = require("express");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve public folder
app.use(express.static("public"));

// Temporary in-memory users list
let users = [];
let id = 1;

// CREATE USER (POST)
app.post("/users", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Name and Email are required" });
    }

    const user = {
        id: id++,
        name,
        email
    };

    users.push(user);

    res.status(201).json({
        message: "User created successfully",
        user
    });
});

// READ ALL USERS (GET)
app.get("/api/users", (req, res) => {
    res.json(users);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
