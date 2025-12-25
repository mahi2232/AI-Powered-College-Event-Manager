const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {type: String, required: true, trim: true},
    email: {type: String, required: true, unique: true, lowercase: true, trim: true},
    password: {type: String, required: true},
    role: {type: String, enum: ["student", "society"], required: true},
    interests: {type: [String], default: []},
    society: {type: mongoose.Schema.Types.ObjectId, ref: "Society", default: null}
  }
);

module.exports = mongoose.model("User", userSchema);
