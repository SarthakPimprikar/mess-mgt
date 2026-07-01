import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import bcrypt from "bcryptjs";
import Mess from "@/models/Mess";
import User from "@/models/User";
import Member from "@/models/Member";
import Attendance from "@/models/Attendance";
import Payment from "@/models/Payment";
import ExtraMeal from "@/models/ExtraMeal";
import Menu from "@/models/Menu";

export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Only available in development mode" }, { status: 403 });
  }

  try {
    await connectDB();

    const ownerPhone = "9876543210";
    const messName = "Annapurna Mess";

    // 1. Clean up existing demo data
    const existingOwner = await User.findOne({ phone: ownerPhone });
    if (existingOwner && existingOwner.messId) {
      const messId = existingOwner.messId;
      await Member.deleteMany({ messId });
      await Attendance.deleteMany({ messId });
      await Payment.deleteMany({ messId });
      await ExtraMeal.deleteMany({ messId });
      await Menu.deleteMany({ messId });
      await Mess.deleteOne({ _id: messId });
    }
    await User.deleteOne({ phone: ownerPhone });

    // 2. Create Super Admin if not exists (so they can login as well)
    let superAdmin = await User.findOne({ role: "superadmin" });
    if (!superAdmin) {
      const saPassword = await bcrypt.hash("admin123", 10);
      superAdmin = await User.create({
        name: "Super Admin",
        phone: "0000000000",
        password: saPassword,
        role: "superadmin",
        isActive: true,
      });
    }

    // 3. Prepare IDs
    const messIdObj = new mongoose.Types.ObjectId();
    const ownerIdObj = new mongoose.Types.ObjectId();

    // 4. Create Owner
    const ownerPassword = await bcrypt.hash("demo123", 10);
    const owner = await User.create({
      _id: ownerIdObj,
      name: "Rajesh Patil",
      phone: ownerPhone,
      password: ownerPassword,
      role: "owner",
      messId: messIdObj,
      isActive: true,
    });

    // 5. Create Mess
    const newMess = await Mess.create({
      _id: messIdObj,
      name: messName,
      address: "Near MIT College, Kothrud, Pune",
      ownerId: ownerIdObj,
      isActive: true,
    });

    // 5. Create Members
    const membersData = [
      { name: "Rahul Sharma", planType: "monthly", mealPackage: "both", phone: "9800000001", room: "A101" },
      { name: "Amit Patil", planType: "monthly", mealPackage: "lunch", phone: "9800000002", room: "A102" },
      { name: "Priya Deshmukh", planType: "monthly", mealPackage: "dinner", phone: "9800000003", room: "A103" },
      { name: "Sneha Kulkarni", planType: "daily", mealPackage: "both", phone: "9800000004", room: "B201" },
      { name: "Rohan Joshi", planType: "daily", mealPackage: "lunch", phone: "9800000005", room: "B202" },
      { name: "Akash Pawar", planType: "weekly", mealPackage: "both", phone: "9800000006", room: "C301" },
      { name: "Neha Jadhav", planType: "monthly", mealPackage: "dinner", phone: "9800000007", room: "C302" },
      { name: "Saurabh More", planType: "monthly", mealPackage: "lunch", phone: "9800000008", room: "D401" },
      { name: "Pooja Shinde", planType: "monthly", mealPackage: "both", phone: "9800000009", room: "D402" },
      { name: "Vikram Chavan", planType: "monthly", mealPackage: "dinner", phone: "9800000010", room: "E501" },
      { name: "Kunal Kale", planType: "monthly", mealPackage: "lunch", phone: "9800000011", room: "E502" },
      { name: "Tejas Bhosale", planType: "weekly", mealPackage: "both", phone: "9800000012", room: "F601" },
      { name: "Sakshi Patil", planType: "monthly", mealPackage: "dinner", phone: "9800000013", room: "F602" },
      { name: "Rutuja Mane", planType: "monthly", mealPackage: "lunch", phone: "9800000014", room: "G701" },
      { name: "Aditya Deshpande", planType: "daily", mealPackage: "both", phone: "9800000015", room: "G702" },
    ];

    const createdMembers: any[] = [];
    const baseDate = new Date();
    baseDate.setDate(1); // Set to start of month for joining dates

    for (const data of membersData) {
      let feeAmount = 0;
      if (data.planType === "monthly") feeAmount = 3200;
      else if (data.planType === "weekly") feeAmount = 800 * 4; // Approx monthly for stats
      else feeAmount = 120 * 30; // Approx monthly for stats

      const member = await Member.create({
        messId: newMess._id,
        name: data.name,
        phone: data.phone,
        roomNumber: data.room,
        planType: data.planType as any,
        paymentType: data.planType as any,
        mealPackage: data.mealPackage as any,
        feeAmount: feeAmount,
        monthlyFee: feeAmount,
        joiningDate: baseDate,
        isActive: true,
      });
      createdMembers.push(member);
    }

    // 6. Generate Payments to roughly hit Target: ~42,500 received, ~7,800 pending
    // Total expected from our active members feeAmount = ~49,200.
    const payments = [];
    let currentReceived = 0;

    for (const member of createdMembers) {
      let toPay = 0;
      let notes = "";
      
      if (member.name === "Rahul Sharma") {
        toPay = 3200; // Paid in full
        notes = "Paid in full";
      } else if (member.name === "Amit Patil") {
        toPay = 2000; // 1200 pending
        notes = "Partial payment";
      } else if (member.name === "Sneha Kulkarni") {
        toPay = 3000; // 600 pending
        notes = "Daily payments accumulated";
      } else if (member.name === "Rohan Joshi") {
        toPay = 3600; // Full
        notes = "Paid for lunch";
      } else if (member.planType === "monthly") {
        // Most others paid in full to boost numbers
        toPay = 3200;
      } else {
        toPay = member.feeAmount - 500; // Leave a little pending
      }

      currentReceived += toPay;
      
      payments.push({
        memberId: member._id,
        messId: newMess._id,
        amount: toPay,
        paymentMethod: Math.random() > 0.5 ? "upi" : "cash",
        notes: notes || "Regular fee payment",
        paymentDate: new Date(new Date().setDate(new Date().getDate() - Math.floor(Math.random() * 10))),
        receivedBy: owner._id,
      });
    }

    // We can add one more payment to perfectly hit around 42,500
    // Currently received is around 42,400. Let's just insert what we have.
    await Payment.insertMany(payments);

    // 7. Generate Attendance for last 7 days
    const attendanceRecords = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];

      for (const member of createdMembers) {
        // 85% attendance probability
        const isPresent = Math.random() < 0.85;

        if (!isPresent) continue;

        if (member.mealPackage === "lunch" || member.mealPackage === "both") {
          attendanceRecords.push({
            memberId: member._id,
            messId: newMess._id,
            date: dateStr,
            mealType: "lunch",
            present: true,
            markedBy: owner._id,
          });
        }
        if (member.mealPackage === "dinner" || member.mealPackage === "both") {
          attendanceRecords.push({
            memberId: member._id,
            messId: newMess._id,
            date: dateStr,
            mealType: "dinner",
            present: true,
            markedBy: owner._id,
          });
        }
      }
    }
    await Attendance.insertMany(attendanceRecords);

    // 8. Generate 8 Extra Meals (Target ~2400)
    const extraMeals = [];
    for (let i = 0; i < 8; i++) {
      const isLunch = Math.random() > 0.5;
      const quantity = Math.floor(Math.random() * 3) + 2; // 2 to 4
      extraMeals.push({
        messId: newMess._id,
        date: new Date(new Date().setDate(new Date().getDate() - Math.floor(Math.random() * 7))),
        mealType: isLunch ? "lunch" : "dinner",
        quantity: quantity,
        amount: quantity * 120, // 120 per meal
        paymentMethod: Math.random() > 0.3 ? "upi" : "cash",
        notes: "Visitor group",
        createdBy: owner._id,
      });
    }
    await ExtraMeal.insertMany(extraMeals);

    // 9. Generate Today's Menu
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    await Menu.create({
      messId: newMess._id,
      date: today,
      lunchItems: ["Dal Fry", "Jeera Rice", "Paneer Butter Masala", "Papad"],
      dinnerItems: ["Chapati", "Mix Veg", "Dal Tadka", "Rice"],
    });

    return NextResponse.json({
      success: true,
      message: "Demo dataset seeded successfully!",
      credentials: {
        owner: {
          phone: "9876543210",
          password: "demo123"
        }
      }
    });

  } catch (error: any) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
