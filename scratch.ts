import mongoose from "mongoose";
import connectDB from "./src/lib/db";
import Mess from "./src/models/Mess";
import User from "./src/models/User";

async function testTransaction() {
  try {
    await connectDB();
    const session = await mongoose.startSession();
    session.startTransaction();

    console.log("Transaction started");

    const newOwner = new User({
      name: "Test",
      phone: "9999999999" + Date.now().toString().slice(-4),
      password: "hash",
      role: "owner",
      isActive: true,
    });
    await newOwner.save({ session });

    console.log("Owner saved");

    const newMess = new Mess({
      name: "Test Mess",
      address: "N/A",
      ownerId: newOwner._id,
      isActive: true,
    });
    await newMess.save({ session });
    
    console.log("Mess saved");
    
    await session.commitTransaction();
    session.endSession();
    console.log("Success");
  } catch (error) {
    console.error("Error:", error);
  } finally {
    process.exit(0);
  }
}

testTransaction();
