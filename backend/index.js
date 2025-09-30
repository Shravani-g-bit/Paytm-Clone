const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mainRouter = require("./routes/index");

const app = express();
const port = 3000; // Or use process.env.PORT

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/v1", mainRouter);

// Root route (optional)
app.get("/", (req, res) => {
  res.send("Welcome to the API server!");
});

// 404 Catch-all
app.use("*", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Start the server
app.listen(port, () => {
  console.log(`App is listening on port ${port}`);
});
