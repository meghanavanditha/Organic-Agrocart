const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const Product = require("../models/Product");


// =========================
// 📁 MULTER CONFIG (IMAGE UPLOAD)
// =========================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

const upload = multer({ storage });


// =========================
// ➕ ADD PRODUCT (FARMER)
// =========================
router.post(
  "/add",
  upload.fields([
    { name: "productImage", maxCount: 1 },
    { name: "certificateImage", maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      const {
        name,
        price,
        place,
        chemicals,
        farmerId,
        category
      } = req.body;

      // ❌ VALIDATION
      if (!name || !price || !place || !farmerId || !category) {
        return res.status(400).json({
          message: "Missing required fields"
        });
      }

      // ✅ CREATE PRODUCT
      const product = new Product({
        name,
        price,
        place,
        chemicals,
        farmerId,
        category,

        productImage: req.files.productImage
          ? req.files.productImage[0].filename
          : null,

        certificateImage: req.files.certificateImage
          ? req.files.certificateImage[0].filename
          : null,

        verified: false,   // 🔥 default pending
        rejected: false    // 🔥 IMPORTANT
      });

      await product.save();

      res.json({
        message: "Product uploaded successfully, waiting for admin approval"
      });

    } catch (err) {
      console.log("ADD PRODUCT ERROR:", err);
      res.status(500).json({ message: "Error adding product" });
    }
  }
);


// =========================
// 📦 GET ALL PRODUCTS
// =========================
router.get("/", async (req, res) => {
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
// 🔍 GET SINGLE PRODUCT
// =========================
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("farmerId", "name email phone");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);

  } catch (err) {
    console.log("GET SINGLE PRODUCT ERROR:", err);
    res.status(500).json({ message: "Error fetching product" });
  }
});


// =========================
// ✅ APPROVE PRODUCT (ADMIN)
// =========================
router.put("/approve-product/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      {
        verified: true,
        rejected: false   // 🔥 reset reject
      },
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    console.log("APPROVE ERROR:", err);
    res.status(500).json({ message: "Error approving product" });
  }
});


// =========================
// ❌ REJECT PRODUCT (ADMIN)
// =========================
router.put("/reject-product/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      {
        verified: false,
        rejected: true   // 🔥 VERY IMPORTANT
      },
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    console.log("REJECT ERROR:", err);
    res.status(500).json({ message: "Error rejecting product" });
  }
});


// =========================
// ❌ DELETE PRODUCT
// =========================
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: "Product deleted" });

  } catch (err) {
    console.log("DELETE ERROR:", err);
    res.status(500).json({ message: "Error deleting product" });
  }
});


module.exports = router;