const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

// ==============================
// 🔧 MIDDLEWARE
// ==============================
app.use(cors());
app.use(express.json());

// ==============================
// 📂 STATIC FOLDER (VERY IMPORTANT)
// ==============================
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ==============================
// 🔗 ROUTES IMPORT
// ==============================
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const adminRoutes = require("./routes/adminRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

// ==============================
// 🔗 ROUTES USE
// ==============================
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/feedback", feedbackRoutes);

// ==============================
// 🌐 DEFAULT ROUTE (TEST)
// ==============================
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

// ==============================
// 🗄️ MONGODB CONNECTION
// ==============================
mongoose.connect("mongodb://127.0.0.1:27017/agrocart")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log("Mongo Error ❌", err));

// ==============================
// 🚀 SERVER START
// ==============================
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});