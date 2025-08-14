const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

async function testAuth() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Find a user to test with
    const users = await User.find().limit(5);
    console.log("\nExisting users:");
    users.forEach((user) => {
      console.log(`- ${user.email} (${user.role})`);
    });

    if (users.length === 0) {
      console.log("\nNo users found. Creating a test user...");

      const testUser = new User({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
        role: "student",
      });

      await testUser.save();
      console.log("Test user created: test@example.com / password123");
    } else {
      // Test password comparison with first user
      const user = users[0];
      console.log(`\nTesting password comparison for: ${user.email}`);

      // Test with a common password
      const testPasswords = ["password123", "123456", "password", "test123"];

      for (const pwd of testPasswords) {
        const isMatch = await user.comparePassword(pwd);
        console.log(
          `Password "${pwd}": ${isMatch ? "✅ MATCH" : "❌ NO MATCH"}`
        );
      }
    }

    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

testAuth();
