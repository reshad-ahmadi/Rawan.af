const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
const fs = require("fs");

const authRoutes = require("./routes/authRoutes");
const carRoutes = require("./routes/carRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
const uploadsDir = path.join(__dirname, "../uploads");
fs.mkdirSync(uploadsDir, { recursive: true });

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(uploadsDir));

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);
app.use("/api", userRoutes);

app.use((err, _req, res, _next) => {
  if (err && err.message && err.message.includes("Only jpg, jpeg, png, and webp")) {
    return res.status(400).json({ message: err.message });
  }
  return res.status(500).json({ message: err.message || "Internal server error" });
});

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found" });
});

module.exports = app;
