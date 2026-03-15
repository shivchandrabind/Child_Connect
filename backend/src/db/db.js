
const mongoose = require("mongoose");

async function connectDB() {
  try {
    if (mongoose.connection.readyState === 0) {   // ✅ Prevent multiple connects
      await mongoose.connect(process.env.MONGODB_kaconnectionURL);
      console.log("✅ MongoDB connected");
    }
  } catch (err) {
    console.error("❌ DB connection error:", err);
  }
}


module.exports = connectDB;
