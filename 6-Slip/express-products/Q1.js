const express = require("express");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve public folder
app.use(express.static("public"));

// In-memory products (no database)
let products = [];
let id = 1;

// CREATE PRODUCT
app.post("/products", (req, res) => {
    const { name, price } = req.body;

    if (!name || !price) {
        return res.status(400).json({ message: "Name and price are required" });
    }

    const product = { id: id++, name, price: Number(price) };
    products.push(product);

    res.status(201).json({
        message: "Product Created Successfully",
        product
    });
});

// READ ALL PRODUCTS
app.get("/api/products", (req, res) => {
    res.json(products);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
