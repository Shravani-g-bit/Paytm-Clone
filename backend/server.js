const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRoutes = require("./routes/user");
const accountRoutes = require("./routes/account");
const transactionRoutes = require("./routes/transaction");
const paymentRoutes = require("./routes/payment"); 
const adminRoutes = require("./routes/admin");

const app = express();
require("dotenv").config();

app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Use the route files
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/accounts", accountRoutes); 
app.use("/api/v1/transactions",transactionRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/admin", adminRoutes);


// A simple test route
app.get("/", (req, res) => {
  res.send("Paytm Backend API is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
