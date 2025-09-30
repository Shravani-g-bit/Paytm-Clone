const express = require("express");
const jwt = require("jsonwebtoken");
const { User, Account } = require("../models/userModel");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const user = new User({ name, email, password, phone });
    await user.save();

    const account = new Account({ userId: user._id, balance: 0 });
    await account.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    // ✅ MODIFIED: Include the user's role in the JWT payload
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "default_secret", {
      expiresIn: "1d",
    });

    res.json({ 
      token, 
      user: { id: user._id, name: user.name, email: user.email, role: user.role } 
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
});

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "default_secret");
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

router.get("/recipients", authenticate, async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.userId } }).select("name email phone");
    res.json(users);
  } catch (err) {
    console.error("Failed to fetch recipients:", err);
    res.status(500).json({ message: "Error fetching recipients" });
  }
});

module.exports = router;