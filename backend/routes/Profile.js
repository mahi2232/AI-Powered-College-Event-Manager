const express = require("express");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// to get the user profile
router.get("/", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
});

// to update user interests
router.put("/interests", authMiddleware, async (req, res) => {
  const { interests } = req.body;

  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { interests },
      { new: true }
    ).select("-password");

    res.json({ message: "Interests updated", user });
  } catch {
    res.status(500).json({ message: "Failed to update interests" });
  }
});

module.exports = router;
