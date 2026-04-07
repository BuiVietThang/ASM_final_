const express = require("express");
const articleController = require("../server/controllers/articleController.cjs");
const authMiddleware = require("../server/middleware/auth.cjs");
const adminMiddleware = require("../server/middleware/admin.cjs");

const router = express.Router();

router.get("/", articleController.getArticles);
router.get("/:id", articleController.getArticle);
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  articleController.createArticle
);
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  articleController.updateArticle
);
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  articleController.deleteArticle
);

module.exports = router;
