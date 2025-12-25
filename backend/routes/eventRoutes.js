const express = require("express");
const Event = require("../models/Event");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

// event creation
router.post("/create", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "society") {
      return res.status(403).json({ message: "Only societies can create events" });
    }

    const user = await User.findById(req.user.id);

    if (!user || !user.society) {
      return res.status(400).json({ message: "Society not linked to user" });
    }

    const newEvent = await Event.create({
      title: req.body.title,
      description: req.body.description,
      date: req.body.date,
      location: req.body.location,
      tags: req.body.tags || [],
      image: req.body.image,
      registrationLink: req.body.registrationLink,

      createdBy: user._id,
      society: user.society,
    });

    res.status(201).json({
      message: "Event created successfully",
      event: newEvent,
    });

  } catch (error) {
    console.error("Create Event Error:", error);
    res.status(500).json({ message: "Failed to create event" });
  }
});

router.get("/my-society", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "society") {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const user = await User.findById(req.user.id);

    if (!user || !user.society) {
      return res.status(400).json({ message: "Society not linked" });
    }

    const events = await Event.find({ society: user.society })
      .populate("society", "name") 
      .sort({ date: -1 });

    res.json(events);

  } catch (error) {
    console.error("Fetch Society Events Error:", error);
    res.status(500).json({ message: "Failed to fetch society events" });
  }
});

// get all events
router.get("/all", async (req, res) => {
  try {
    const events = await Event.find().populate("society", "name");
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch events" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("society", "name");
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    console.error("Fetch Event Error:", error);
    res.status(500).json({ message: "Error fetching event" });
  }
});

// edit event
router.put("/edit/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "society") {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (event.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Cannot edit another society's event" });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ message: "Event updated successfully", event: updatedEvent });

  } catch (error) {
    console.error("Update Event Error:", error);
    res.status(500).json({ message: "Failed to update event" });
  }
});

// delete event
router.delete("/delete/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "society") {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (event.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Cannot delete another society's event" });
    }

    await event.deleteOne();
    res.json({ message: "Event deleted successfully" });

  } catch (error) {
    console.error("Delete Event Error:", error);
    res.status(500).json({ message: "Failed to delete event" });
  }
});

module.exports = router;
