const express = require("express");
const Society = require("../models/Society");

const router = express.Router();

// Get all active societies
router.get("/", async (req, res) => {
  try {
    const societies = await Society.find({ isActive: true });
    res.json(societies);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch societies" });
  }
});

module.exports = router;
