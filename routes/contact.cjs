const express = require("express");
const contactController = require("../server/controllers/contactController.cjs");
const authMiddleware = require("../server/middleware/auth.cjs");
const adminMiddleware = require("../server/middleware/admin.cjs");

const router = express.Router();

router.post("/", contactController.sendRequest);
router.get("/", authMiddleware, adminMiddleware, contactController.getAll);
router.put(
  "/status",
  authMiddleware,
  adminMiddleware,
  contactController.updateStatus
);

module.exports = router;
