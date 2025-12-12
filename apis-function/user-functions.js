const User = require("../models/user");

// Create single user
exports.createUser = async (req, res) => {
  try {
    console.log('Received data:', req.body);
    const{firstName, email, secondName, mobileNumber, password}=req.body;
    
    if (!firstName || !email) {
      return res.status(400).json({
        success: false,
        message: "firstName and email are required"
      });
    }
    
    const newUser = new User({
      firstName: firstName,
      email: email,
      secondName: secondName,
      mobileNumber: mobileNumber || req.body.mobile,
      password: password,
    });
    
    console.log('About to save user:', newUser);
    const savedUser = await newUser.save();
    console.log('✅ User saved to DB:', savedUser);
    
    return res.status(200).json({
      success: true,
      message: "User is created successfully",
      data: savedUser
    });
  } catch (e) {
    console.log('❌ Database error:', e);
    res.status(500).json({
      success: false,
      error: e.message,
    });
  }
};

// Create multiple users
exports.createManyUsers = async (req, res) => {
  try {
    console.log('Received multiple users:', req.body);
    const { users } = req.body;
    
    if (!users || !Array.isArray(users)) {
      return res.status(400).json({
        success: false,
        message: "users array is required"
      });
    }
    
    const savedUsers = await User.insertMany(users);
    console.log('✅ Multiple users saved:', savedUsers.length);
    
    return res.status(200).json({
      success: true,
      message: `${savedUsers.length} users created successfully`,
      data: savedUsers
    });
  } catch (e) {
    console.log('❌ Error creating multiple users:', e);
    res.status(500).json({
      success: false,
      error: e.message,
    });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    console.log('✅ Found users:', users.length);
    return res.status(200).json({
      success: true,
      data: users
    });
  } catch (e) {
    console.log('❌ Error fetching users:', e);
    res.status(500).json({
      success: false,
      error: e.message,
    });
  }
};

// Update user email
exports.updateEmail = async (req, res) => {
  try {
    console.log('Update email request:', req.body);
    const { userId, newEmail } = req.body;
    
    if (!userId || !newEmail) {
      return res.status(400).json({
        success: false,
        message: "userId and newEmail are required"
      });
    }
    
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { email: newEmail },
      { new: true }
    );
    
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }
    
    console.log('✅ Email updated:', updatedUser);
    
    return res.status(200).json({
      success: true,
      message: "Email updated successfully",
      data: updatedUser
    });
  } catch (e) {
    console.log('❌ Error updating email:', e);
    res.status(500).json({
      success: false,
      error: e.message,
    });
  }
};
