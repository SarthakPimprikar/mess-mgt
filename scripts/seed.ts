import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { loadEnvConfig } from "@next/env";

// Load environment variables from .env.local
const projectDir = process.cwd();
loadEnvConfig(projectDir);

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/mess-mgt";

const userSchema = new mongoose.Schema({
  name: String,
  phone: String,
  password: { type: String, select: false },
  role: String,
  isActive: Boolean,
});
const User = mongoose.models.User || mongoose.model("User", userSchema);

async function seed() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected.");

    const phone = "9999999999";
    const password = "password123";

    const existingAdmin = await User.findOne({ phone });
    if (existingAdmin) {
      console.log("Superadmin already exists. Phone:", phone);
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    await User.create({
      name: "Super Admin",
      phone,
      password: hashedPassword,
      role: "superadmin",
      isActive: true,
    });

    console.log("✅ Superadmin created successfully!");
    console.log("Phone: ", phone);
    console.log("Password: ", password);
  } catch (error) {
    console.error("Error seeding data:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected.");
    process.exit(0);
  }
}

seed();
