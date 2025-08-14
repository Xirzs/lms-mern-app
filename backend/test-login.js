const axios = require("axios");

async function testLogin() {
  try {
    console.log("Testing login API directly...");

    const response = await axios.post("http://localhost:5001/api/auth/login", {
      email: "nirajmali877@gmail.com",
      password: "password123",
    });

    console.log("✅ Login successful!");
    console.log("Response:", response.data);
  } catch (error) {
    console.log("❌ Login failed!");
    console.log("Status:", error.response?.status);
    console.log("Error:", error.response?.data || error.message);
  }
}

testLogin();
