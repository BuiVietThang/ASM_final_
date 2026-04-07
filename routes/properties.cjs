const express = require("express");
const propertyController = require("../server/controllers/propertyController.cjs");
const authMiddleware = require("../server/middleware/auth.cjs");
const adminMiddleware = require("../server/middleware/admin.cjs"); // sửa đường dẫn
const router = express.Router();

router.get("/", propertyController.getProperties);
router.get("/:id", propertyController.getProperty);
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  propertyController.createProperty
);
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  propertyController.updateProperty
);
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  propertyController.deleteProperty
);

module.exports = router;
