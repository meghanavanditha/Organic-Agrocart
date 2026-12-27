const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/agrocart")
.then(async () => {

  await User.create({
    name: "Admin",
    email: "admin@gmail.com",
    password: "1234",
    role: "admin",
    approved: true
  });

  console.log("✅ Admin Created");
  process.exit();

});