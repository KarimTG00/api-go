// models/Ambassador.js

const mongoose = require("mongoose");

const ambassadorSchema = new mongoose.Schema(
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
    telephone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    age: Number,

    // Gamification
    niveau: {
      type: String,
      enum: ["level_1", "level_2", "level_3"],
      default: "level_1",
    },

    // Stats
    totalVendu: {
      type: Number,
      default: 0,
    },
    totalCommissions: {
      type: Number,
      default: 0,
    },

    notifications: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    selfPurchaseRatio: {
      type: Number,
      default: 0,
      min: 0,
      max: 1,
    },
  },
  {
    timestamps: true,
  }
);
// Index pour recherche rapide

ambassadorSchema.index({ location: 1, level: -1 });

module.exports = mongoose.model("Ambassador", ambassadorSchema);
