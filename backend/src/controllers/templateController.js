const Template = require("../models/Template");

const getTemplates = async (req, res) => {
  try {
    const { category, tab, premium } = req.query;
    const filter = {};

    if (category && category !== "all") {
      filter.category = category;
    }

    if (tab && tab !== "all") {
      filter.subType = tab;
    }

    if (premium === "true") {
      filter.isPremium = true;
    } else if (premium === "false") {
      filter.isPremium = false;
    }

    const templates = await Template.find(filter).sort({ createdAt: -1 });
    return res.json(templates);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch templates", error: error.message });
  }
};

module.exports = { getTemplates };
