const express = require("express");
const router = express.Router();

const Feedback = require("../models/Feedback");
const Product = require("../models/Product");


// ✅ ADD FEEDBACK
router.post("/add", async (req, res) => {
  try {
    const { productId, text } = req.body;

    const feedback = new Feedback({
      productId,
      text
    });

    await feedback.save();

    res.json({ message: "Feedback added" });

  } catch (err) {
    res.status(500).json({ message: "Error adding feedback" });
  }
});


// ✅ FARMER FEEDBACK (FILTERED)
router.get("/farmer/:farmerId", async (req, res) => {
  try {
    const products = await Product.find({
      farmerId: req.params.farmerId
    });

    const productIds = products.map(p => p._id);

    const feedbacks = await Feedback.find({
      productId: { $in: productIds }
    }).populate("productId");

    res.json(feedbacks);

  } catch (err) {
    res.status(500).json({ message: "Error fetching feedback" });
  }
});


// ✅ ADMIN ALL FEEDBACK
router.get("/all", async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate({
        path: "productId",
        populate: {
          path: "farmerId",
          select: "name email phone"
        }
      });

    res.json(feedbacks);

  } catch (err) {
    res.status(500).json({ message: "Error fetching feedback" });
  }
});


// 🔥 THIS LINE IS MANDATORY
module.exports = router;