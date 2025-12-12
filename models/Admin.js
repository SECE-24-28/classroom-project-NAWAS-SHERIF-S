const mongoose = require("mongoose");
const Admin = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  secondName: {
    type: String,
  },
  email: {
    type: String,
    required: true,
  },
  mobileNumber: {
    type: String,
  },
  password: {
    type: String,
    required: true,
  },
});
module.exports = mongoose.model("Admin", Admin);