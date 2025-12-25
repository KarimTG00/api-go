// models/User.js

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      trim: true,
    },
    telephone: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      index: true,
    },
    password: {
      type: String,
      required: true, // Hash avec bcrypt
      index: true,
    },
    role: {
      type: String,
      enum: ["vendeur", "ambassadeur", "admin", "client"],
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "suspendu", "banni"],
      default: "active",
    },
  },
  {
    timestamps: true, // createdAt, updatedAt auto
  }
);

module.exports = mongoose.model("User", userSchema);
