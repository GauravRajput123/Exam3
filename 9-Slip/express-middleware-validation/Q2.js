const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 3000;

// ----------------------------
// MIDDLEWARES
// ----------------------------
app.use(bodyParser.json());         // Parse JSON data
app.use(bodyParser.urlencoded({     // Parse form data
    extended: true
}));
app.use(express.static("public"));  // Serve frontend

// Auto-create users.json if not present
if (!fs.existsSync("users.json")) {
    fs.writeFileSync("users.json", JSON.stringify([]));
}

// Utility function to read JSON file
const getUsers = () => JSON.parse(fs.readFileSync("users.json"));
const saveUsers = (data) => fs.writeFileSync("users.json", JSON.stringify(data, null, 2));

// ----------------------------
// ROUTES
// ----------------------------

// CREATE USER
app.post("/users", (req, res) => {
    const { name, email } = req.body;

    // Validation
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and email are required!"
        });
    }

    const users = getUsers();
    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);
    saveUsers(users);

    res.status(201).json({
        success: true,
        message: "User created successfully",
        user: newUser
    });
});

// READ USERS
app.get("/users", (req, res) => {
    const users = getUsers();

    res.json({
        success: true,
        total: users.length,
        users
    });
});

// ----------------------------
// START SERVER
// ----------------------------
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
