const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Sample Products
let products = [
    { id: 1, name: "Laptop", price: 55000 },
    { id: 2, name: "Smartphone", price: 25000 }
];

// Shopping Cart
let cart = [];

// Get Products
app.get("/products", (req, res) => {
    res.json(products);
});

// Add Product (Admin)
app.post("/products", (req, res) => {
    const product = {
        id: Date.now(),
        name: req.body.name,
        price: req.body.price
    };

    products.push(product);
    res.status(201).json(product);
});

// Add to Cart
app.post("/cart", (req, res) => {
    cart.push(req.body);
    res.json({ message: "Product added to cart" });
});

// Checkout
app.post("/checkout", (req, res) => {
    res.json({
        message: "Order placed successfully",
        items: cart
    });

    cart = [];
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
