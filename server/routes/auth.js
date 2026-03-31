const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db/db");
const { JWT_SECRET } = require("../middleware/auth");

// POST /api/auth/register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  // Validation
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are required" });
  }
  if (name.trim().length < 2) {
    return res.status(400).json({ error: "Name must be at least 2 characters" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email address" });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }

  // Check uniqueness
  const existing = await db("users").where({ email: email.toLowerCase() }).first();
  if (existing) {
    return res.status(409).json({ error: "An account with this email already exists" });
  }

  // Hash password
  const password_hash = await bcrypt.hash(password, 12);

  const [id] = await db("users").insert({
    name: name.trim(),
    email: email.toLowerCase(),
    password_hash,
    role: "buyer",
  });

  const token = jwt.sign({ id, email: email.toLowerCase(), name: name.trim(), role: "buyer" }, JWT_SECRET, {
    expiresIn: "7d",
  });

  return res.status(201).json({ token, user: { id, name: name.trim(), email: email.toLowerCase(), role: "buyer" } });
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const user = await db("users").where({ email: email.toLowerCase() }).first();
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = jwt.sign({ id: user.id, email: user.email, name: user.name, role: user.role }, JWT_SECRET, {
    expiresIn: "7d",
  });

  return res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

// GET /api/auth/me
router.get("/me", require("../middleware/auth").authMiddleware, async (req, res) => {
  const user = await db("users").where({ id: req.user.id }).select("id", "name", "email", "role").first();
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json({ user });
});

module.exports = router;
