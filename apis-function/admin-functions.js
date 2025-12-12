const Admin = require("../models/Admin");

// Create admin
exports.createAdmin = async (req, res) => {
  try {
    console.log('Admin data received:', req.body);
    const { firstName, secondName, email, mobileNumber, password } = req.body;
    
    if (!firstName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "firstName, email and password are required"
      });
    }
    
    const newAdmin = new Admin({
      firstName,
      secondName,
      email,
      mobileNumber,
      password,
    });
    
    const savedAdmin = await newAdmin.save();
    console.log('✅ Admin saved:', savedAdmin);
    
    return res.status(200).json({
      success: true,
      message: "Admin created successfully",
      data: savedAdmin
    });
  } catch (e) {
    console.log('❌ Admin creation error:', e);
    res.status(500).json({
      success: false,
      error: e.message,
    });
  }
};

// Get all admins
exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find();
    console.log('✅ Found admins:', admins.length);
    return res.status(200).json({
      success: true,
      data: admins
    });
  } catch (e) {
    console.log('❌ Error fetching admins:', e);
    res.status(500).json({
      success: false,
      error: e.message,
    });
  }
};