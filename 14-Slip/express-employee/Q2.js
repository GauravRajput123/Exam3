const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static HTML files
app.use(express.static(path.join(__dirname, "public")));

const DATA_FILE = "./employees.json";

// Read Employee List
app.get("/employees", (req, res) => {
  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file");
    res.send(JSON.parse(data));
  });
});

// Create Employee
app.post("/employees", (req, res) => {
  const { id, name, salary } = req.body;

  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file");

    let employees = JSON.parse(data);
    employees.push({ id, name, salary });

    fs.writeFile(DATA_FILE, JSON.stringify(employees, null, 2), () => {
      res.send("<h2>Employee Added Successfully</h2><a href='/'>Back</a>");
    });
  });
});

// Update Employee
app.post("/update-employee", (req, res) => {
  const { id, name, salary } = req.body;

  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file");

    let employees = JSON.parse(data);
    let emp = employees.find(e => e.id == id);

    if (!emp)
      return res.send("<h2>Employee not found!</h2><a href='/update.html'>Back</a>");

    emp.name = name;
    emp.salary = salary;

    fs.writeFile(DATA_FILE, JSON.stringify(employees, null, 2), () => {
      res.send("<h2>Employee Updated!</h2><a href='/update.html'>Back</a>");
    });
  });
});

// Start Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
