const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

console.log("Testing MongoDB connection...");
console.log(
  "MongoDB URI:",
  process.env.MONGODB_URI?.replace(/\/\/.*@/, "//***:***@")
); // Hide credentials

mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB connected successfully!");
    console.log("Database name:", mongoose.connection.name);
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    console.error("\n🔧 Troubleshooting tips:");
    console.error("1. Check your MongoDB Atlas connection string");
    console.error("2. Verify username and password are correct");
    console.error("3. Ensure IP address is whitelisted");
    console.error("4. Check if cluster is running");
    process.exit(1);
  });
