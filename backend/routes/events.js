const express = require("express");
const Event = require("../models/Event");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// society creates evts only
router.post("/create", authMiddleware, async (req, res) => {
  if (req.user.role !== "society") {
    return res.status(403).json({ message: "Unauthorized" });
  }

  try {
    const event = await Event.create({
      ...req.body,
      createdBy: req.user.id,
      society: req.user.societyId, // thru jwt
    });

    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: "Failed to create event" });
  }
});

// getting all events
router.get("/all", async (req, res) => {
  const events = await Event.find().populate("society", "name");
  res.json(events);
});

// getting evnts by the specific society
router.get("/my-society", authMiddleware, async (req, res) => {
  if (req.user.role !== "society") {
    return res.status(403).json({ message: "Unauthorized" });
  }

  const events = await Event.find({
    society: req.user.societyId,
  });

  res.json(events);
});

module.exports = router;
