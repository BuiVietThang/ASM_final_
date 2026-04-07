const express = require("express");
const wishlistController = require("../server/controllers/wishlistController.cjs");
const authMiddleware = require("../server/middleware/auth.cjs");

const router = express.Router();

router.use(authMiddleware);
router.get("/", wishlistController.getWishlist);
router.post("/toggle", wishlistController.toggle);

module.exports = router;
