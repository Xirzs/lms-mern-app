const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const email = process.argv[2];
    const newPassword = process.argv[3] || "password123";

    if (!email) {
      console.log("Usage: node reset-password.js <email> [newPassword]");
      console.log(
        "Example: node reset-password.js user@example.com password123"
      );
      process.exit(1);
    }

    const user = await User.findOne({ email });
    if (!user) {
      console.log(`User with email ${email} not found`);
      process.exit(1);
    }

    user.password = newPassword;
    await user.save();

    console.log(`✅ Password reset successful for ${email}`);
    console.log(`New password: ${newPassword}`);
    console.log(`You can now login with these credentials.`);

    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

resetPassword();
