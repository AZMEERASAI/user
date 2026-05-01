const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true },
    category: {
      type: String,
      enum: ["birthday", "anniversary", "festivals"],
      required: true
    },
    subType: {
      type: String,
      enum: ["shayari", "joke", "updesh"],
      required: true
    },
    isPremium: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Template", templateSchema);
