const express = require("express");
const router = express.Router();

const serviceController = require("../controllers/serviceController");
const authMiddleware = require("../middleware/authMiddleware"); // ✅ REQUIRED

router.post("/", authMiddleware, serviceController.createService);
router.get("/", authMiddleware, serviceController.getAllServices);
router.patch("/:id", authMiddleware, serviceController.updateService);
router.delete("/:id", authMiddleware, serviceController.deleteService);

module.exports = router;
