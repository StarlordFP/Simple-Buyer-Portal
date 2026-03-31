const express = require("express");
const router = express.Router();
const db = require("../db/db");
const { authMiddleware } = require("../middleware/auth");

// GET /api/favourites — user's favourited properties
router.get("/", authMiddleware, async (req, res) => {
  const userId = req.user.id;
  const favourites = await db("favourites")
    .join("properties", "favourites.property_id", "properties.id")
    .where("favourites.user_id", userId)
    .select("properties.*", "favourites.created_at as favourited_at")
    .orderBy("favourites.created_at", "desc");

  return res.json({ favourites });
});

// POST /api/favourites/:propertyId — add to favourites
router.post("/:propertyId", authMiddleware, async (req, res) => {
  const userId = req.user.id;
  const propertyId = parseInt(req.params.propertyId, 10);

  if (isNaN(propertyId)) {
    return res.status(400).json({ error: "Invalid property ID" });
  }

  const property = await db("properties").where({ id: propertyId }).first();
  if (!property) {
    return res.status(404).json({ error: "Property not found" });
  }

  // Check if already favourited
  const existing = await db("favourites").where({ user_id: userId, property_id: propertyId }).first();
  if (existing) {
    return res.status(409).json({ error: "Property already in favourites" });
  }

  await db("favourites").insert({ user_id: userId, property_id: propertyId });
  return res.status(201).json({ message: "Added to favourites", property_id: propertyId });
});

// DELETE /api/favourites/:propertyId — remove from favourites
router.delete("/:propertyId", authMiddleware, async (req, res) => {
  const userId = req.user.id;
  const propertyId = parseInt(req.params.propertyId, 10);

  if (isNaN(propertyId)) {
    return res.status(400).json({ error: "Invalid property ID" });
  }

  // Enforce ownership — only delete your own favourite
  const deleted = await db("favourites").where({ user_id: userId, property_id: propertyId }).delete();
  if (!deleted) {
    return res.status(404).json({ error: "Favourite not found" });
  }

  return res.json({ message: "Removed from favourites", property_id: propertyId });
});

module.exports = router;
