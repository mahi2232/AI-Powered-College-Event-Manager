const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Society = require("../models/Society");
const jwt = require("jsonwebtoken");

const router = express.Router();

// SIGNUP
router.post("/signup", async (req, res) => {
  const { fullName, email, password, role, societyId } = req.body;

  try {
    // society validation
    let society = null;

    if (role === "society") {
      if (!societyId) {
        return res.status(400).json({ message: "Society is required" });
      }

      society = await Society.findById(societyId);

      if (!society)
        return res.status(400).json({ message: "Invalid society selected" });

      if (!society.isActive)
        return res.status(403).json({ message: "Society is disabled by admin" });

      if (society.isRegistered)
        return res.status(400).json({ message: "Society already registered" });
    }

    // user?
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    // user creation
    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role,
      society: role === "society" ? societyId : null,
    });

    if (role === "society") {
      await Society.findByIdAndUpdate(societyId, {
        isRegistered: true,
      });
    }

    res.status(201).json({ message: "Signup successful" });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password, role } = req.body;

  try {
    const user = await User.findOne({ email }).populate("society");

    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    if (user.role !== role)
      return res.status(400).json({ message: "Incorrect role selection" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        society: user.society
          ? {
              id: user.society._id,
              name: user.society.name,
            }
          : null,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// TOKEN VERIFICATION
router.get("/me", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token)
      return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password").populate("society");

    if (!user)
      return res.status(404).json({ message: "User not found" });

    res.json({ user });
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
});

module.exports = router;
