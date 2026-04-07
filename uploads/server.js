const express = require("express");
const path = require("path");
const cors = require("cors");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175",
      "http://localhost:5176",
      "http://localhost:5177",
      "http://localhost:5178",
      "http://localhost:5179",
      "http://localhost:3000",
    ],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
const authRoutes = require("./routes/auth.cjs");
const propertyRoutes = require("./routes/properties.cjs");
const articleRoutes = require("./routes/articles.cjs");
const wishlistRoutes = require("./routes/wishlist.cjs");
const cartRoutes = require("./routes/cart.cjs");
const contactRoutes = require("./routes/contact.cjs");

app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/contact", contactRoutes);

// Admin static files
app.use("/admin", express.static(path.join(__dirname, "admin")));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({ message: "Internal server error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`
    ╔══════════════════════════════════════════════════════╗
    ║     🏠 Viet Thang Real Estate API Server 🏠          ║
    ╠══════════════════════════════════════════════════════╣
    ║  Server running on: http://localhost:${PORT}          ║
    ║  Admin panel: http://localhost:${PORT}/admin          ║
    ║  API endpoint: http://localhost:${PORT}/api           ║
    ╚══════════════════════════════════════════════════════╝
    `);
});

module.exports = app;
