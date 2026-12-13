require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "10kb" }));

// 1. POST - Create New User
app.post("/api/users", async (req, res, next) => {
  try {
    const { name, contact, address } = req.body;

    if (
      typeof name !== "string" ||
      typeof contact !== "string" ||
      typeof address !== "string" ||
      !name.trim() ||
      !contact.trim() ||
      !address.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid name, contact and address",
      });
    }

    const newUser = await User.create({
      name: name.trim(),
      contact: contact.trim(),
      address: address.trim(),
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: newUser,
    });
  } catch (err) {
    next(err);
  }
});

// 2. GET - Get All Users
app.get("/api/users", async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalUsers: users.length,
      data: users,
    });
  } catch (err) {
    next(err);
  }
});

// 3. PUT - Update Existing User
app.put("/api/users/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const { name, contact, address } = req.body;

    if (
      typeof name !== "string" ||
      typeof contact !== "string" ||
      typeof address !== "string" ||
      !name.trim() ||
      !contact.trim() ||
      !address.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid name, contact and address are required",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      {
        name: name.trim(),
        contact: contact.trim(),
        address: address.trim(),
      },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (err) {
    next(err);
  }
});

// 4. DELETE - Delete User
app.delete("/api/users/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err) {
    next(err);
  }
});

// 404 & Global Error Handlers
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

// Connect to MongoDB, then start server
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB Atlas");
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });