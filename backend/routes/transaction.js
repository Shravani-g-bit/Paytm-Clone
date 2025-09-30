const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const { auth } = require("../middleware/authMiddleware"); // ✅ Destructured correctly
const Transaction = require("../models/transactionModel");
const { Account, User } = require("../models/userModel");

// ✅ Route to handle transactions that are not Razorpay-based (e.g., bank transfers)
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
      session.endSession();
      return res.status(404).json({ success: false, message: "Sender or recipient not found." });
    }

    if (sender.balance < amount) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ success: false, message: "Insufficient balance." });
    }

    sender.balance -= amount;
    recipient.balance += amount;

    await sender.save({ session });
    await recipient.save({ session });

    const senderTransaction = new Transaction({
      userId: senderId,
      recipientId: recipientId,
      type: "sent",
      amount: amount,
      status: "success",
      description: `Sent to ${recipient.name}`,
    });

    const recipientTransaction = new Transaction({
      userId: recipientId,
      recipientId: senderId,
      type: "received",
      amount: amount,
      status: "success",
      description: `Received from ${sender.name}`,
    });

    await senderTransaction.save({ session });
    await recipientTransaction.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.json({ success: true, message: "Bank transfer completed successfully." });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error("Error in bank-transfer backend:", error);
    res.status(500).json({ success: false, message: "Bank transfer failed" });
  }
});

// ✅ Get transaction history for the logged-in user
router.get("/", auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId }).sort({ date: -1 });
    res.json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    res.status(500).json({ message: "Failed to fetch transactions." });
  }
});

module.exports = router;
