// models/Vendor.js

const mongoose = require("mongoose");

const vendorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    nom: {
      type: String,
      required: true,
    },
    activite: {
      type: String,
      required: true,
    },
    telephone: {
      type: String,
      required: true,
    },
    address: { type: String, required: true },

    // Gamification
    badge: {
      type: String,
      enum: ["bronze", "silver", "gold", "platinum"],
      default: "bronze",
    },

    // Stats
    totalVentes: {
      type: Number,
      default: 0,
    },
    totalRevenue: {
      type: Number,
      default: 0,
    },
    notifications: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    // Anti-fraud
    securityDeposit: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index pour recherche rapide
vendorSchema.index({ location: 1, badge: -1 });

module.exports = mongoose.model("Vendor", vendorSchema);
