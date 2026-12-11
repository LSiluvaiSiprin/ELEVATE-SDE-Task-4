require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");

async function createAdmin() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing");
    }

    if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
      throw new Error("Set ADMIN_USERNAME and ADMIN_PASSWORD in .env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const username = process.env.ADMIN_USERNAME.trim();
    const password = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      12
    );

    const existing = await Admin.findOne({ username });

    if (existing) {
      existing.password = password;
      await existing.save();
      console.log(`Admin "${username}" password updated successfully.`);
    } else {
      await Admin.create({ username, password });
      console.log(`Admin "${username}" created successfully.`);
    }
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();