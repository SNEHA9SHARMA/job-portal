const bcrypt = require("bcrypt");
const { generateToken } = require("../config/jwt");
const pool = require("../config/db");
const { sendMail } = require("../services/mailService");
 // for sending OTPs

// Temporary in-memory store for OTPs (better: use Redis or DB)
let otpStore = {};

exports.login = async (req, res) => {
  console.log(req.body);
  try {
    console.log("✅ Login route hit!");
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ message: "Email, password, and role are required" });
    }

    // Fetch user
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (result.rows.length === 0) return res.status(401).json({ message: "Invalid credentials!" });

    const user = result.rows[0];
    console.log(user);
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials!" });

    // Role check
    if (user.role !== role) {
      return res.status(403).json({ message: `You cannot login as ${role}` });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[email] = { otp, expires: Date.now() + 5 * 60 * 1000 }; // valid for 5 mins

    // Send OTP via email
    await sendMail(
      email,
      "Your 2FA OTP Code",
      `Your OTP is: ${otp}. It is valid for 5 minutes.`
    );

    console.log(`📨 Sent OTP ${otp} to ${email}`);

    res.json({ message: "OTP sent to your email. Please verify.", step: "OTP_REQUIRED" });
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ message: "Server error", details: err.message });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const stored = otpStore[email];

    if (!stored || stored.otp !== otp || Date.now() > stored.expires) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // ✅ Clear OTP after success
    delete otpStore[email];

    // Fetch user for JWT
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    const user = result.rows[0];

    const token = generateToken(
      {
        userId: user.user_id,
        name: user.name, 
        role: user.role,
        recruiterId: user.recruiter_id || null,
      },
      "2h"
    );

    res.json({
      message: "✅ Login successful with 2FA!",
      token,
      user: {
        id: user.user_id,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("❌ OTP verification error:", err);
    res.status(500).json({ message: "Server error", details: err.message });
  }
};

