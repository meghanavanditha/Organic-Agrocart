const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  },
  text: String
});

module.exports = mongoose.model("Feedback", feedbackSchema);