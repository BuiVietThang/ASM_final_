const express = require("express");
const authController = require("../server/controllers/authController.cjs");
const authMiddleware = require("../server/middleware/auth.cjs");

const router = express.Router();

router.post("/login", authController.login);
router.post("/register", authController.register);
router.get("/profile", authMiddleware, authController.getProfile);

module.exports = router;
