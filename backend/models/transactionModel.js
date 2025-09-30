const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  // The user who initiated or is the subject of the transaction
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  
  // The recipient of the transaction (e.g., in a Send transaction)
  // This field is now a reference to another user, providing a strong link.
  recipientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  },
  
  // A clear and descriptive type for the transaction
  type: {
    type: String,
    enum: ["sent", "received", "recharge"], 
    required: true 
  },
  
  amount: { 
    type: Number, 
    required: true,
    min: 0 
  },
  
  // Current status of the transaction
  status: { 
    type: String, 
    enum: ["success", "failed"], 
    default: "success" 
  },
  
  // Optional field for a user's note or description
  description: { 
    type: String 
  },
  
  // Automatically records the timestamp of the transaction
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model("Transaction", transactionSchema);