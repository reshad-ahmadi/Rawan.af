const bcrypt = require("bcryptjs");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");

function validateEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function register(req, res) {
  const { full_name, email, phone, password } = req.body;

  if (!full_name || !email || !password) {
    return res.status(400).json({ message: "full_name, email, and password are required" });
  }
  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  const existing = await User.findByEmail(email.toLowerCase());
  if (existing) {
    return res.status(409).json({ message: "Email is already registered" });
  }

  const hash = await bcrypt.hash(password, 10);
  const user = await User.createUser({
    full_name,
    email: email.toLowerCase(),
    phone,
    password: hash,
  });

  const token = generateToken({ id: user.id, email: user.email, is_admin: user.is_admin });
  return res.status(201).json({ token, user });
}

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  const user = await User.findByEmail(String(email).toLowerCase());
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  if (user.is_blocked) {
    return res.status(403).json({ message: "User is blocked" });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = generateToken({ id: user.id, email: user.email, is_admin: user.is_admin });
  return res.status(200).json({ token, user: User.toPublicUser(user) });
}

async function getProfile(req, res) {
  return res.status(200).json(req.user);
}

async function updateProfile(req, res) {
  const { full_name, phone } = req.body;
  const updated = await User.updateProfile(req.user.id, { full_name, phone });
  return res.status(200).json(updated);
}

async function changePassword(req, res) {
  const { current_password, new_password } = req.body;

  if (!current_password || !new_password) {
    return res.status(400).json({ message: "current_password and new_password are required" });
  }
  if (String(new_password).length < 6) {
    return res.status(400).json({ message: "New password must be at least 6 characters" });
  }

  const user = await User.findWithPasswordById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const ok = await bcrypt.compare(current_password, user.password);
  if (!ok) {
    return res.status(401).json({ message: "Current password is incorrect" });
  }

  const hash = await bcrypt.hash(new_password, 10);
  await User.updatePassword(req.user.id, hash);
  return res.status(200).json({ message: "Password changed successfully" });
}

function logout(_req, res) {
  return res.status(200).json({ message: "Logout successful on client side" });
}

module.exports = {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  changePassword,
};
