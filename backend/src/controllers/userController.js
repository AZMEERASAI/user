const User = require("../models/User");

const getMe = async (req, res) => res.json(req.user);

const updateMe = async (req, res) => {
  try {
    const { name, profilePicture } = req.body;
    const updates = {};
    if (name) updates.name = name;
    if (profilePicture) updates.profilePicture = profilePicture;

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true
    }).select("-password -refreshToken");
    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update profile", error: error.message });
  }
};

module.exports = { getMe, updateMe };
