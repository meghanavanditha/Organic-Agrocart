const mongoose = require("mongoose"); // ✅ ADD THIS

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  place: String,
  chemicals: String,
  category: String,

  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  productImage: String,
  certificateImage: String,

  verified: {
    type: Boolean,
    default: false
  },

  rejected: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Product", productSchema);