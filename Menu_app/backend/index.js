const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const paymentRoute = require("./routes/payments");
const WriteUp = require("./routes/writeup"); // Importing the WriteUp routes

// Initialize App
const app = express();

// Setting up environment variables
dotenv.config();

// Middlewares
app.use(express.json());
app.use(cors());

// Routing
app.use("/api/payment/", paymentRoute);
app.use("/admin", WriteUp); // Using the WriteUp module for admin routes

// Listening App
const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Listening on port ${port}`));
