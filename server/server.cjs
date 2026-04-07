const express = require("express");
const cors = require("cors");
const path = require("path");
const Property = require("./models/Property.cjs");
require("dotenv").config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 5000;
  const allowedOrigins = new Set(
    [process.env.CLIENT_URL, "http://localhost:5173", "http://127.0.0.1:5173"]
      .filter(Boolean)
      .map((origin) => origin.trim())
  );
  const devOriginPatterns = [
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/,
    /^https?:\/\/192\.168\.\d{1,3}\.\d{1,3}(:\d+)?$/,
    /^https?:\/\/10\.\d{1,3}\.\d{1,3}\.\d{1,3}(:\d+)?$/,
    /^https?:\/\/172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}(:\d+)?$/,
  ];

  app.use(
    cors({
      origin(origin, callback) {
        if (
          !origin ||
          allowedOrigins.has(origin) ||
          (process.env.NODE_ENV !== "production" &&
            devOriginPatterns.some((pattern) => pattern.test(origin)))
        ) {
          return callback(null, true);
        }

        return callback(new Error(`Origin ${origin} is not allowed by CORS`));
      },
      credentials: true,
    })
  );
  app.use(express.json());

  const seededDefaults = await Property.seedDefaultsIfEmpty();
  if (seededDefaults) {
    console.log("Seeded default properties because the database was empty.");
  }

  // Mount API routes
  app.use("/api", require("../routes/auth.cjs"));
  app.use("/api/properties", require("../routes/properties.cjs"));
  app.use("/api/articles", require("../routes/articles.cjs"));
  app.use("/api/cart", require("../routes/cart.cjs"));
  app.use("/api/wishlist", require("../routes/wishlist.cjs"));
  app.use("/api/contact", require("../routes/contact.cjs"));

  if (process.env.NODE_ENV === "production") {
    const distPath = path.join(__dirname, "../dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(
        `Port ${PORT} is already in use. Set PORT environment variable to another port and retry.`
      );
      process.exit(1);
    }
    throw err;
  });
}

startServer();
