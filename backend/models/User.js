const mongoose = require("mongoose"); // ✅ MUST BE FIRST LINE

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  password: String,

  role: {
    type: String,
    enum: ["customer", "farmer", "admin"]
  },

  approved: {
    type: Boolean,
    default: false
  },

  rejected: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("User", userSchema);