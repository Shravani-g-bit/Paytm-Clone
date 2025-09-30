const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const { auth } = require("../middleware/authMiddleware");
const { User } = require("../models/userModel");
const Transaction = require("../models/transactionModel");
const Account = require("../models/accountModel"); 

// ✅ GET: Fetch current user's balance from Account collection
router.get("/balance", auth, async (req, res) => {
  try {
    const account = await Account.findOne({ userId: req.userId }).sort({ createdAt: -1 });

    if (!account) {
      return res.status(404).json({ message: "Account not found" });
    }

    res.json({ balance: account.balance });
  } catch (err) {
    console.error("❌ Error fetching balance:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ POST: Bank transfer between users
router.post("/bank-transfer", auth, async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { amount, recipientId } = req.body;
    const senderId = req.userId;

    const sender = await User.findById(senderId).session(session);
    const recipient = await User.findById(recipientId).session(session);

    if (!sender || !recipient) {
      await session.abortTransaction();
      return res.status(404).json({ message: "Sender or recipient not found." });
    }

    if (sender.balance < amount) {
      await session.abortTransaction();
      return res.status(400).json({ message: "Insufficient balance." });
    }

    sender.balance -= amount;
    recipient.balance += amount;

    await sender.save({ session });
    await recipient.save({ session });

    const senderTx = new Transaction({
      userId: senderId,
      recipientId,
      type: "sent",
      amount,
      status: "success",
      description: `Sent to ${recipient.name}`,
    });

    const recipientTx = new Transaction({
      userId: recipientId,
      recipientId: senderId,
      type: "received",
      amount,
      status: "success",
      description: `Received from ${sender.name}`,
    });

    await senderTx.save({ session });
    await recipientTx.save({ session });

    await session.commitTransaction();
    res.json({ message: "Bank transfer completed successfully." });
  } catch (error) {
    await session.abortTransaction();
    console.error("❌ Bank transfer failed:", error.message);
    res.status(500).json({ message: "Bank transfer failed." });
  } finally {
    session.endSession();
  }
});

// ✅ POST: Save Razorpay recharge transaction
router.post("/recharge", auth, async (req, res) => {
  try {
    const { amount, description } = req.body;

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.balance += amount;
    await user.save();

    const rechargeTx = new Transaction({
      userId: req.userId,
      type: "recharge",
      amount,
      status: "success",
      description: description || "Mobile recharge",
    });

    await rechargeTx.save();
    res.json({ message: "Recharge successful and transaction saved." });
  } catch (error) {
    console.error("❌ Recharge failed:", error.message);
    res.status(500).json({ message: "Recharge failed." });
  }
});

module.exports = router;
