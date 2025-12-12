const mongoose = require("mongoose");
exports.connect = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/sri-eshwar-backend-1");
    console.log("✅ Database connected successfully to: sri-eshwar-backend-1");
  } catch (e) {
    console.log("❌ Error connecting to database:", e.message);
  }
};

mongoose.connection.on('error', (err) => {
  console.log('❌ MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB disconnected');
});

//get

//post

//put

//delete
