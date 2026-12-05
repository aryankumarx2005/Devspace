const express = require("express");
const cors = require("cors");
const postRoutes = require("./routes/postRoutes");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",") : true }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "devspace-api" });
});

app.use("/api/posts", postRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  // Invalid MongoDB ObjectId in the URL -> client error, not a server error
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid post id" });
  }
  res.status(err.status || 500).json({
    message: err.message || "Internal server error"
  });
});

module.exports = app;