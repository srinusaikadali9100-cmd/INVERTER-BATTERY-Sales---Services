const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, "db.json");

app.use(express.json());
app.use(express.static(__dirname));

function readDb() {
  try {
    const raw = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(raw);
  } catch (error) {
    return { orders: [], products: [], settings: { password: "950231", email: "srinusaikadali9100@gmail.com" } };
  }
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

function ensureDb() {
  if (!fs.existsSync(DB_PATH)) {
    writeDb({ orders: [], products: [], settings: { password: "950231", email: "srinusaikadali9100@gmail.com" } });
  }
}

ensureDb();

app.get("/api/orders", (req, res) => {
  const db = readDb();
  res.json(db.orders);
});

app.post("/api/orders", (req, res) => {
  const { product, name, email, phone, message, address, price } = req.body;
  if (!product || !name || !email) {
    return res.status(400).json({ error: "Missing required order fields." });
  }

  const db = readDb();
  const order = {
    id: `ORD-${Date.now()}`,
    datetime: new Date().toLocaleString(),
    product,
    name,
    email,
    phone,
    message,
    address,
    price,
  };

  db.orders.unshift(order);
  writeDb(db);
  res.status(201).json(order);
});

app.delete("/api/orders", (req, res) => {
  const db = readDb();
  db.orders = [];
  writeDb(db);
  res.json({ success: true });
});

app.get("/api/products", (req, res) => {
  const db = readDb();
  res.json(db.products || []);
});

app.post("/api/products", (req, res) => {
  const product = req.body;
  if (!product.name || product.price == null) {
    return res.status(400).json({ error: "Product name and price are required." });
  }

  const db = readDb();
  const nextId = db.products.length > 0 ? Math.max(...db.products.map((item) => item.id)) + 1 : 1;
  const newProduct = { id: nextId, ...product };
  db.products.unshift(newProduct);
  writeDb(db);
  res.status(201).json(newProduct);
});

app.put("/api/products/:id", (req, res) => {
  const productId = parseInt(req.params.id, 10);
  const db = readDb();
  const productIndex = db.products.findIndex((item) => item.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ error: "Product not found." });
  }

  db.products[productIndex] = { ...db.products[productIndex], ...req.body, id: productId };
  writeDb(db);
  res.json(db.products[productIndex]);
});

app.delete("/api/products/:id", (req, res) => {
  const productId = parseInt(req.params.id, 10);
  const db = readDb();
  const productIndex = db.products.findIndex((item) => item.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ error: "Product not found." });
  }

  db.products.splice(productIndex, 1);
  writeDb(db);
  res.json({ success: true });
});

app.get("/api/settings", (req, res) => {
  const db = readDb();
  res.json(db.settings || {});
});

app.put("/api/settings", (req, res) => {
  const db = readDb();
  db.settings = { ...db.settings, ...req.body };
  writeDb(db);
  res.json(db.settings);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
