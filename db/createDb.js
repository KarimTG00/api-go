const mongoose = require("mongoose");
const dotenv = require("dotenv").config();
const url = process.env.MONGO_URL;

const createDb = async () => {
  try {
    await mongoose.connect(url);
    console.log("Database connected successfully");
  } catch (err) {
    console.log("Database connection failed", err);
  }
};
module.exports = createDb;
