const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, unique: true, sparse: true },
    password: { type: String },
    profilePicture: {
      type: String,
      default: "/default-avatar.svg"
    },
    authProvider: {
      type: String,
      enum: ["email", "guest"],
      default: "email"
    },
    refreshToken: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
