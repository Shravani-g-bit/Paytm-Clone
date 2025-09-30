const express = require("express");
const jwt = require("jsonwebtoken");
const { auth, protectAdmin } = require("../middleware/authMiddleware");
const { User } = require("../models/userModel");
const Transaction = require("../models/transactionModel");
const router = express.Router();

// Load environment variables
const adminSecret = process.env.ADMIN_SECRET_KEY;
const JWT_SECRET = process.env.JWT_SECRET;

// Original Admin Login Route (Unchanged)
router.post("/login", (req, res) => {
  const { firstName, lastName, secretKey } = req.body;

  if (!firstName || !lastName || !secretKey) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (secretKey !== adminSecret) {
    return res.status(401).json({ message: "Invalid Secret Key" });
  }

  const token = jwt.sign(
    {
      role: "admin",
      firstName,
      lastName,
      userId: "admin",
    },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Admin login successful",
    token,
    admin: { firstName, lastName },
  });
});

// Get All Users (for admin dashboard)
router.get("/users", auth, protectAdmin, async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password");
    res.json(users);
  } catch (err) {
    console.error("Error fetching users:", err.message);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

//  Get All Transactions
router.get("/transactions", auth, protectAdmin, async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    console.error("Error fetching transactions:", err.message);
    res.status(500).json({ message: "Failed to fetch transactions" });
  }
});

// Get Dashboard Stats
router.get("/stats", auth, protectAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalTransactions = await Transaction.countDocuments();
    const totalAmount = await Transaction.aggregate([
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    res.json({
      totalUsers,
      totalTransactions,
      totalAmount: totalAmount[0]?.total || 0,
    });
  } catch (err) {
    console.error(" Error fetching stats:", err.message);
    res.status(500).json({ message: "Failed to fetch dashboard stats" });
  }
});

// Delete a User
router.delete("/user/:id", auth, protectAdmin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("Error deleting user:", err.message);
    res.status(500).json({ message: "Failed to delete user" });
  }
});

// Block a User (set status to 'blocked')
router.put("/user/:id/block", auth, protectAdmin, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { status: "blocked" });
    res.json({ message: "User blocked successfully" });
  } catch (err) {
    console.error("Error blocking user:", err.message);
    res.status(500).json({ message: "Failed to block user" });
  }
});

module.exports = router;
