const express = require("express");
const carController = require("../controllers/carController");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/users/me/listings", authMiddleware, carController.getMyListings);

router.get("/favorites", authMiddleware, carController.getFavorites);
router.post("/favorites/:carId", authMiddleware, carController.addFavorite);
router.delete("/favorites/:carId", authMiddleware, carController.deleteFavorite);

router.get("/admin/users", authMiddleware, adminMiddleware, carController.adminGetUsers);
router.delete("/admin/users/:id", authMiddleware, adminMiddleware, carController.adminDeleteUser);
router.put("/admin/users/:id/block", authMiddleware, adminMiddleware, carController.adminBlockUser);

router.get("/admin/cars", authMiddleware, adminMiddleware, carController.adminGetCars);
router.delete("/admin/cars/:id", authMiddleware, adminMiddleware, carController.adminDeleteCar);

module.exports = router;
