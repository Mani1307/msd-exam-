const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Fake data arrays
let products = [
  { id: 1, name: "Laptop", price: 999, description: "High performance laptop" },
  { id: 2, name: "Phone", price: 499, description: "Smartphone with camera" },
  { id: 3, name: "Headphones", price: 199, description: "Noise cancelling headphones" },
];

let orders = [
  { id: 1, productId: 1, quantity: 2, status: "Pending" },
  { id: 2, productId: 2, quantity: 1, status: "Shipped" },
];

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "🚀 Welcome to the Express E-commerce API",
    description: "This API allows you to view products, create and manage orders, and track order status.",
    endpoints: {
      products: {
        viewAll: "GET /api/products",
        addProduct: "POST /api/products"
      },
      orders: {
        viewAll: "GET /api/orders",
        createOrder: "POST /api/orders",
        updateStatus: "PUT /api/orders/:id/status"
      }
    },
    sampleData: {
      products: [
        { id: 1, name: "Laptop", price: 999, description: "High performance laptop" },
        { id: 2, name: "Phone", price: 499, description: "Smartphone with camera" }
      ],
      orders: [
        { id: 1, productId: 1, quantity: 2, status: "Pending" },
        { id: 2, productId: 2, quantity: 1, status: "Shipped" }
      ]
    },
    instructions: "Use the endpoints above to interact with the API and see sample data."
  });
});

// PRODUCTS

// View all products
app.get("/api/products", (req, res) => {
  res.json({ success: true, count: products.length, data: products });
});

// Add new product
app.post("/api/products", (req, res) => {
  const { name, price, description } = req.body;
  const newProduct = { id: products.length + 1, name, price, description };
  products.push(newProduct);
  res.status(201).json({ success: true, data: newProduct });
});

// ORDERS

// View all orders
app.get("/api/orders", (req, res) => {
  // Include product info in order
  const ordersWithProduct = orders.map((order) => {
    const product = products.find((p) => p.id === order.productId);
    return { ...order, product };
  });
  res.json({ success: true, count: orders.length, data: ordersWithProduct });
});

// Create new order
app.post("/api/orders", (req, res) => {
  const { productId, quantity } = req.body;
  const product = products.find((p) => p.id === productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const newOrder = {
    id: orders.length + 1,
    productId,
    quantity,
    status: "Pending",
  };
  orders.push(newOrder);
  res.status(201).json({ success: true, data: newOrder });
});

// Update order status
app.put("/api/orders/:id/status", (req, res) => {
  const order = orders.find((o) => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ message: "Order not found" });

  const { status } = req.body;
  order.status = status || order.status;
  res.json({ success: true, data: order });
});

// Start server
const PORT = 5000;
app.listen(PORT, () =>
  console.log(` Express E-commerce API running on http://localhost:${PORT}`)
);
