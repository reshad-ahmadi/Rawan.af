const path = require("path");
const Car = require("../models/Car");
const User = require("../models/User");

function requiredFields(payload, fields) {
  return fields.filter((field) => payload[field] === undefined || payload[field] === null || payload[field] === "");
}

async function getAllCars(req, res) {
  const cars = await Car.listCars(req.query || {});
  return res.status(200).json(cars);
}

async function getCarById(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid car id" });
  }

  const car = await Car.getCarById(id);
  if (!car) {
    return res.status(404).json({ message: "Car not found" });
  }

  const images = await Car.listImages(id);
  return res.status(200).json({ ...car, images });
}

async function createCar(req, res) {
  const missing = requiredFields(req.body, [
    "title",
    "brand",
    "model",
    "year",
    "price",
    "mileage",
    "fuel_type",
    "transmission",
    "color",
    "location",
  ]);

  if (missing.length > 0) {
    return res.status(400).json({ message: `Missing fields: ${missing.join(", ")}` });
  }

  const created = await Car.createCar(req.user.id, req.body);
  return res.status(201).json(created);
}

async function updateCar(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid car id" });
  }

  const updated = await Car.updateCar(id, req.user.id, req.body);
  if (!updated) {
    return res.status(404).json({ message: "Car not found or not owned by user" });
  }
  return res.status(200).json(updated);
}

async function deleteCar(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid car id" });
  }

  const ok = await Car.deleteCar(id, req.user.id);
  if (!ok) {
    return res.status(404).json({ message: "Car not found or not owned by user" });
  }
  return res.status(200).json({ message: "Car deleted" });
}

async function uploadCarImages(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid car id" });
  }

  const car = await Car.getCarById(id);
  if (!car || car.user_id !== req.user.id) {
    return res.status(404).json({ message: "Car not found or not owned by user" });
  }

  const files = req.files || [];
  if (!Array.isArray(files) || files.length === 0) {
    return res.status(400).json({ message: "No images uploaded" });
  }

  const created = [];
  for (const file of files) {
    const imageUrl = `/uploads/${path.basename(file.path)}`;
    const image = await Car.addImage(id, imageUrl);
    created.push(image);
  }

  return res.status(201).json(created);
}

async function removeCarImage(req, res) {
  const carId = Number(req.params.id);
  const imageId = Number(req.params.imageId);

  if (!Number.isInteger(carId) || !Number.isInteger(imageId) || carId <= 0 || imageId <= 0) {
    return res.status(400).json({ message: "Invalid car/image id" });
  }

  const car = await Car.getCarById(carId);
  if (!car || car.user_id !== req.user.id) {
    return res.status(404).json({ message: "Car not found or not owned by user" });
  }

  const ok = await Car.removeImage(imageId, carId);
  if (!ok) {
    return res.status(404).json({ message: "Image not found" });
  }
  return res.status(200).json({ message: "Image removed" });
}

async function getMyListings(req, res) {
  const cars = await Car.listUserCars(req.user.id);
  return res.status(200).json(cars);
}

async function getFavorites(req, res) {
  const favorites = await Car.listFavorites(req.user.id);
  return res.status(200).json(favorites);
}

async function addFavorite(req, res) {
  const carId = Number(req.params.carId);
  if (!Number.isInteger(carId) || carId <= 0) {
    return res.status(400).json({ message: "Invalid car id" });
  }

  const car = await Car.getCarById(carId);
  if (!car) {
    return res.status(404).json({ message: "Car not found" });
  }

  await Car.addFavorite(req.user.id, carId);
  return res.status(201).json({ message: "Added to favorites" });
}

async function deleteFavorite(req, res) {
  const carId = Number(req.params.carId);
  if (!Number.isInteger(carId) || carId <= 0) {
    return res.status(400).json({ message: "Invalid car id" });
  }

  const ok = await Car.removeFavorite(req.user.id, carId);
  if (!ok) {
    return res.status(404).json({ message: "Favorite not found" });
  }
  return res.status(200).json({ message: "Removed from favorites" });
}

async function adminGetUsers(_req, res) {
  const users = await User.listAll();
  return res.status(200).json(users);
}

async function adminDeleteUser(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid user id" });
  }
  await User.deleteById(id);
  return res.status(200).json({ message: "User deleted" });
}

async function adminBlockUser(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid user id" });
  }

  const blocked = req.body.blocked !== false;
  const updated = await User.setBlocked(id, blocked);
  if (!updated) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.status(200).json(updated);
}

async function adminGetCars(_req, res) {
  const cars = await Car.listAllCarsAdmin();
  return res.status(200).json(cars);
}

async function adminDeleteCar(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid car id" });
  }
  const ok = await Car.deleteCarAdmin(id);
  if (!ok) {
    return res.status(404).json({ message: "Car not found" });
  }
  return res.status(200).json({ message: "Car deleted" });
}

module.exports = {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  uploadCarImages,
  removeCarImage,
  getMyListings,
  getFavorites,
  addFavorite,
  deleteFavorite,
  adminGetUsers,
  adminDeleteUser,
  adminBlockUser,
  adminGetCars,
  adminDeleteCar,
};
