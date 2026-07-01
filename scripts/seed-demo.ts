import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGO_URI = "mongodb+srv://pimprikarsarthaksynture_db_user:sarthak%40mess@messmgt.jdae9r0.mongodb.net/?appName=MessMGT&retryWrites=true&w=majority";

const MessSchema = new mongoose.Schema({
  name: String,
  address: String,
  ownerId: mongoose.Schema.Types.ObjectId,
  isActive: Boolean,
});

const UserSchema = new mongoose.Schema({
  name: String,
  phone: { type: String, unique: true },
  password: { type: String, select: false },
  role: { type: String, enum: ["superadmin", "owner"] },
  messId: mongoose.Schema.Types.ObjectId,
  isActive: Boolean,
});

const MemberSchema = new mongoose.Schema({
  messId: mongoose.Schema.Types.ObjectId,
  name: String,
  phone: String,
  roomNumber: String,
  planType: String,
  paymentType: String,
  mealPackage: String,
  feeAmount: Number,
  monthlyFee: Number,
  joiningDate: Date,
  isActive: Boolean,
});

const AttendanceSchema = new mongoose.Schema({
  memberId: mongoose.Schema.Types.ObjectId,
  messId: mongoose.Schema.Types.ObjectId,
  date: String,
  mealType: String,
  present: Boolean,
  markedBy: mongoose.Schema.Types.ObjectId,
});

const PaymentSchema = new mongoose.Schema({
  memberId: mongoose.Schema.Types.ObjectId,
  messId: mongoose.Schema.Types.ObjectId,
  amount: Number,
  paymentMethod: String,
  paymentDate: Date,
  notes: String,
  receivedBy: mongoose.Schema.Types.ObjectId,
});

const ExtraMealSchema = new mongoose.Schema({
  messId: mongoose.Schema.Types.ObjectId,
  date: Date,
  mealType: String,
  quantity: Number,
  amount: Number,
  paymentMethod: String,
  notes: String,
  createdBy: mongoose.Schema.Types.ObjectId,
});

const MenuSchema = new mongoose.Schema({
  messId: mongoose.Schema.Types.ObjectId,
  date: Date,
  lunchItems: [String],
  dinnerItems: [String],
});

const Mess = mongoose.models.Mess || mongoose.model("Mess", MessSchema);
const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Member = mongoose.models.Member || mongoose.model("Member", MemberSchema);
const Attendance = mongoose.models.Attendance || mongoose.model("Attendance", AttendanceSchema);
const Payment = mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);
const ExtraMeal = mongoose.models.ExtraMeal || mongoose.model("ExtraMeal", ExtraMealSchema);
const Menu = mongoose.models.Menu || mongoose.model("Menu", MenuSchema);

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    const ownerPhone = "9876543210";
    const messName = "Annapurna Mess";

    // Clean up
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

    console.log("Cleaned up existing demo data");

    const newMess = await Mess.create({
      name: messName,
      address: "Near MIT College, Kothrud, Pune",
      isActive: true,
    });

    const ownerPassword = await bcrypt.hash("demo123", 10);
    const owner = await User.create({
      name: "Rajesh Patil",
      phone: ownerPhone,
      password: ownerPassword,
      role: "owner",
      messId: newMess._id,
      isActive: true,
    });

    newMess.ownerId = owner._id;
    await newMess.save();

    console.log("Created Mess and Owner");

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

    const createdMembers = [];
    const baseDate = new Date();
    baseDate.setDate(1); 

    for (const data of membersData) {
      let feeAmount = 0;
      if (data.planType === "monthly") feeAmount = 3200;
      else if (data.planType === "weekly") feeAmount = 800 * 4;
      else feeAmount = 120 * 30; 

      const member = await Member.create({
        messId: newMess._id,
        name: data.name,
        phone: data.phone,
        roomNumber: data.room,
        planType: data.planType,
        paymentType: data.planType,
        mealPackage: data.mealPackage,
        feeAmount: feeAmount,
        monthlyFee: feeAmount,
        joiningDate: baseDate,
        isActive: true,
      });
      createdMembers.push(member);
    }
    console.log("Created 15 Members");

    const payments = [];
    let currentReceived = 0;

    for (const member of createdMembers) {
      let toPay = 0;
      let notes = "";
      
      if (member.name === "Rahul Sharma") {
        toPay = 3200;
        notes = "Paid in full";
      } else if (member.name === "Amit Patil") {
        toPay = 2000;
        notes = "Partial payment";
      } else if (member.name === "Sneha Kulkarni") {
        toPay = 3000;
        notes = "Daily payments accumulated";
      } else if (member.name === "Rohan Joshi") {
        toPay = 3600;
        notes = "Paid for lunch";
      } else if (member.planType === "monthly") {
        toPay = 3200;
      } else {
        toPay = member.feeAmount - 500;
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

    await Payment.insertMany(payments);
    console.log("Created Payments");

    const attendanceRecords = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];

      for (const member of createdMembers) {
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
    console.log("Created Attendance");

    const extraMeals = [];
    for (let i = 0; i < 8; i++) {
      const isLunch = Math.random() > 0.5;
      const quantity = Math.floor(Math.random() * 3) + 2;
      extraMeals.push({
        messId: newMess._id,
        date: new Date(new Date().setDate(new Date().getDate() - Math.floor(Math.random() * 7))),
        mealType: isLunch ? "lunch" : "dinner",
        quantity: quantity,
        amount: quantity * 120,
        paymentMethod: Math.random() > 0.3 ? "upi" : "cash",
        notes: "Visitor group",
        createdBy: owner._id,
      });
    }
    await ExtraMeal.insertMany(extraMeals);
    console.log("Created Extra Meals");

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    await Menu.create({
      messId: newMess._id,
      date: today,
      lunchItems: ["Dal Fry", "Jeera Rice", "Paneer Butter Masala", "Papad"],
      dinnerItems: ["Chapati", "Mix Veg", "Dal Tadka", "Rice"],
    });
    console.log("Created Menu");

    console.log("✅ Seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error);
    process.exit(1);
  }
}

seed();
