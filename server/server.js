
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcryptjs = require("bcryptjs");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;
const DB_PATH = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ytLogin";

app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect(DB_PATH)
  .then(() => {
    console.log("✅ MongoDB is connected");
    console.log("📂 Connected to Database:", mongoose.connection.name); // DB ka naam confirm karega
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));

// ✅ Schema & Model
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});
const User = mongoose.model("User", userSchema);

// ✅ Register Route
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Hash password
    const hashPassword = await bcryptjs.hash(password, 10);

    // Save new user
    const newUser = new User({ name, email, password: hashPassword });
    const savedUser = await newUser.save();

    res.status(201).json({ message: "User registered successfully", user: savedUser });
  } catch (error) {
    console.error("❌ Error during registration:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ✅ Login Route
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    res.status(200).json({ message: "Login successful", user });
  } catch (error) {
    console.error("❌ Error during login:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ✅ Start server
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

// ✅ Handle port busy error
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.log(`⚠️ Port ${PORT} is busy, trying another port...`);
    const newServer = app.listen(0, () => {
      const actualPort = newServer.address().port;
      console.log(`🚀 Server started on http://localhost:${actualPort}`);
    });
  } else {
    console.error(err);
  }
});
