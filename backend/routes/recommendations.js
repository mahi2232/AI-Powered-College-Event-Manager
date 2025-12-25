const express = require("express");
const axios = require("axios");
const Event = require("../models/Event");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user || user.role !== "student") {
      return res.json([]);
    }

    const interests = user.interests || [];
    if (interests.length === 0) {
      return res.json([]);
    }

    const events = await Event.find()
      .populate("society", "name");

    // Send populated events to ML service
    const mlResponse = await axios.post("http://localhost:5000/recommend", {
      interests,
      events,
    });

    res.json(mlResponse.data);

  } catch (error) {
    console.error("Recommendation error:", error.message);
    res.status(500).json([]);
  }
});

module.exports = router;
