const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const User = require("../models/User");

// =========================
// 📦 GET ALL PRODUCTS
// =========================
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find()
      .populate("farmerId", "name email phone");

    res.json(products);
  } catch (err) {
    console.log("GET PRODUCTS ERROR:", err);
    res.status(500).json({ message: "Error fetching products" });
  }
});

// =========================
// 👨‍🌾 GET ALL FARMERS
// =========================
router.get("/farmers", async (req, res) => {
  try {
    const farmers = await User.find({ role: "farmer" });

    res.json(farmers);
  } catch (err) {
    console.log("GET FARMERS ERROR:", err);
    res.status(500).json({ message: "Error fetching farmers" });
  }
});

// =========================
// ✅ APPROVE PRODUCT
// =========================
router.put("/approve-product/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { verified: true, rejected: false },
      { new: true }
    );

    res.json(product);
  } catch (err) {
    console.log("APPROVE ERROR:", err);
    res.status(500).json({ message: "Error approving product" });
  }
});

// =========================
// ❌ REJECT PRODUCT
// =========================
router.put("/reject-product/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { verified: false, rejected: true },
      { new: true }
    );

    res.json(product);
  } catch (err) {
    console.log("REJECT ERROR:", err);
    res.status(500).json({ message: "Error rejecting product" });
  }
});

// =========================
// ✅ APPROVE FARMER
// =========================
router.put("/approve-farmer/:id", async (req, res) => {
  try {
    const farmer = await User.findByIdAndUpdate(
      req.params.id,
      { approved: true, rejected: false },
      { new: true }
    );

    res.json(farmer);
  } catch (err) {
    console.log("APPROVE FARMER ERROR:", err);
    res.status(500).json({ message: "Error approving farmer" });
  }
});

// =========================
// ❌ REJECT FARMER
// =========================
router.put("/reject-farmer/:id", async (req, res) => {
  try {
    const farmer = await User.findByIdAndUpdate(
      req.params.id,
      { approved: false, rejected: true },
      { new: true }
    );

    res.json(farmer);
  } catch (err) {
    console.log("REJECT FARMER ERROR:", err);
    res.status(500).json({ message: "Error rejecting farmer" });
  }
});

module.exports = router;