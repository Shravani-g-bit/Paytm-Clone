require("dotenv").config(); // ✅ Make sure this is at the top

const express = require("express");
const router = express.Router();
const { auth } = require("../middleware/authMiddleware"); // ✅ correct
const Razorpay = require("razorpay");
const crypto = require("crypto");
const Transaction = require("../models/transactionModel");

// ✅ Debug logs to confirm env variables are loaded
console.log("Loaded env Razorpay Key ID:", process.env.RAZORPAY_KEY_ID);
console.log("Loaded env Razorpay Key Secret:", process.env.RAZORPAY_KEY_SECRET);

// ✅ Razorpay instance initialization
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ✅ Route to create a new Razorpay order (called by the frontend)
router.post("/create-order", auth, async (req, res) => {
  try {
    const { amount, currency = "INR" } = req.body;

    // ✅ Log incoming amount for debugging
    console.log("Received amount for order:", amount);

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "Amount must be greater than 0" });
    }

    const order = await razorpay.orders.create({
      amount: amount * 100, // Amount in paise
      currency,
      receipt: `receipt_${Date.now()}`,
    });

    // ✅ Log order response for debugging
    console.log("Created Razorpay order:", order);

    res.status(201).json({
      success: true,
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: process.env.RAZORPAY_KEY_ID, // ✅ Add this line to send the key
    });
  } catch (err) {
    // ✅ Enhanced error logging
    console.error("❌ Error creating order:", err.response?.data || err.message || err);
    res.status(500).json({ error: "Failed to create Razorpay order" });
  }
});

// ✅ Route to verify the payment and save the transaction (called by the frontend after payment)
router.post("/verify", auth, async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    amount,
    type,
    description,
  } = req.body;

  const hmac = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET);
  hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
  const generatedSignature = hmac.digest("hex");

  if (generatedSignature !== razorpay_signature) {
    console.log("❌ Invalid Razorpay signature");
    return res.status(400).json({ success: false, message: "Payment verification failed" });
  }

  try {
    const newTransaction = new Transaction({
      userId: req.userId,
      amount: amount,
      type: type,
      description: description,
      status: "success",
      razorpayPaymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
    });
    await newTransaction.save();

    // You can also add logic here to update the user's balance

    res.status(200).json({ success: true, message: "Payment successful and verified." });
  } catch (err) {
    console.error("❌ Error saving transaction:", err);
    res.status(500).json({ success: false, message: "Failed to save transaction details" });
  }
});

module.exports = router;
