const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true },
    organizer: { type: String },
    location: { type: String, required: true },
    tags: { type: [String], default: [] },
    image: { type: String },
    registrationLink: { type: String }, // Google Form link aaegi
    society: { type: mongoose.Schema.Types.ObjectId, ref: "Society" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true } 
  }
);

module.exports = mongoose.model("Event", eventSchema);
