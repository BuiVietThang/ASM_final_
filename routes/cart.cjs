const express = require("express");
const cartController = require("../server/controllers/cartController.cjs");
const authMiddleware = require("../server/middleware/auth.cjs");

const router = express.Router();

router.use(authMiddleware);
router.get("/", cartController.getCart);
router.post("/add", cartController.add);
router.post("/remove", cartController.remove);
router.post("/clear", cartController.clear);
router.post("/checkout", cartController.checkout);

module.exports = router;
