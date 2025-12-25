const mongoose = require("mongoose");

const societySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  isActive: { type: Boolean, default: true },
  isRegistered: { type: Boolean, default: false }
});

module.exports = mongoose.model("Society", societySchema);
