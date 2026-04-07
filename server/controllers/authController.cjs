const User = require("../models/User.cjs");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const authController = {
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res
          .status(400)
          .json({ message: "Email and password are required" });
      }

      const user = await User.findByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET || "vietthang_realestate_secret_key_2026",
        { expiresIn: "7d" }
      );

      const { password: _, ...userWithoutPassword } = user;
      res.json({
        success: true,
        token,
        user: userWithoutPassword,
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Server error. Please try again." });
    }
  },

  register: async (req, res) => {
    try {
      const { fullName, email, phone, password, role } = req.body;

      if (!fullName || !email || !phone || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
      }

      const userId = await User.create({
        fullName,
        email,
        phone,
        password,
        role,
      });
      const user = await User.findById(userId);

      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET || "vietthang_realestate_secret_key_2026",
        { expiresIn: "7d" }
      );

      res.status(201).json({
        success: true,
        token,
        user,
      });
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({ message: "Server error. Please try again." });
    }
  },

  getProfile: async (req, res) => {
    try {
      const user = await User.findById(req.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Get profile error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
};

module.exports = authController;
