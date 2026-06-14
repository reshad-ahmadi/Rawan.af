const express = require("express");
const carController = require("../controllers/carController");
const { authMiddleware } = require("../middleware/authMiddleware");
const { upload } = require("../middleware/uploadMiddleware");

const router = express.Router();

router.get("/", carController.getAllCars);
router.get("/:id", carController.getCarById);
router.post("/", authMiddleware, carController.createCar);
router.put("/:id", authMiddleware, carController.updateCar);
router.delete("/:id", authMiddleware, carController.deleteCar);

router.post("/:id/images", authMiddleware, upload.array("images", 8), carController.uploadCarImages);
router.delete("/:id/images/:imageId", authMiddleware, carController.removeCarImage);

module.exports = router;
