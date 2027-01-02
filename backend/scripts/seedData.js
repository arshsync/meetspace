import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/userModel.js";
import connectDB from "../config/db.js";
import sampleUsers from "./sampleData.js";
import dotenv from "dotenv";

dotenv.config({
  path: new URL("../.env", import.meta.url),
});

const seedUsers = async () => {
  try {
    await connectDB();

    // Delete all existing users
    await User.deleteMany({});
    console.log("Existing users deleted.");

    // Hash passwords
    const hashedUsers = await Promise.all(
      sampleUsers.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      })),
    );

    // Insert sample users
    await User.insertMany(hashedUsers);

    console.log(`${sampleUsers.length} sample users inserted successfully.`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedUsers();
