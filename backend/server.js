require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const recipeRoutes = require("./routes/recipe");

const app = express(); // ✅ app created first

// ✅ middleware FIRST
app.use(cors());
app.use(express.json());

// Database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/auth", require("./routes/auth"));
app.use("/api/recipe", require("./routes/recipe"));
// app.use("/recipes", recipeRoutes);

// Test route (optional but useful)
app.get("/", (req, res) => {
  res.send("Server is running");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`),
  console.log("HF KEY:", process.env.HF_API_KEY)
);
