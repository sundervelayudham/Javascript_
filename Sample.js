// bot.js - Vibium AI Intent-Based Automation
// Uses plain English descriptions instead of XPath/CSS selectors
const { browser } = require("vibium");

async function startHealingTest() {
  console.log("🚀 Initializing Vibium Engine...");

  try {
    // 1. Start browser
    const bro = await browser.start();
    const vibe = await bro.page();

    // 2. Navigate to target URL
    console.log("🌐 Navigating to SauceDemo...");
    await vibe.go("https://www.saucedemo.com");

    // 3. AI Intent-Based Automation - Describe what you want in plain English
    console.log("👉 Logging in with AI intent-based actions...");

    // Find textbox for entering username (AI understands this is an input field)
    const usernameField = vibe.find({
      role: "textbox",
      near: "Username", // AI finds the textbox near the word "Username"
    });
    await usernameField.fill("standard_user");
    console.log("✓ Username entered");

    // Find password input field using semantic intent
    const passwordField = vibe.find({
      role: "textbox",
      near: "Password", // AI finds the textbox near the word "Password"
    });
    await passwordField.fill("secret_sauce");
    console.log("✓ Password entered");

    // Find and click the login button using plain English intent
    const loginButton = vibe.find({
      role: "button",
      text: "Login", // AI understands this is the login button by its text
    });
    await loginButton.click();
    console.log("✓ Login button clicked");

    // Wait for page to load
    console.log("⏳ Waiting for page to load...");
    await new Promise((r) => setTimeout(r, 3000));

    console.log("✅ Success! AI-based self-healing automation completed.");

    // 4. Take screenshot
    const screenshot = await vibe.screenshot();
    console.log("📸 Screenshot captured");

    // 5. Close the session
    await bro.stop();
    console.log("🏁 Browser closed.");
  } catch (error) {
    console.error("❌ Automation Error:", error.message);
  }
}

// Start the process
startHealingTest();
