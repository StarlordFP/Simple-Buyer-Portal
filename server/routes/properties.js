const express = require("express");
const router = express.Router();
const db = require("../db/db");
const { authMiddleware } = require("../middleware/auth");

// GET /api/properties — list all with favourite status for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  const userId = req.user.id;
  const properties = await db("properties").select("*").orderBy("id");

  const favourites = await db("favourites").where({ user_id: userId }).pluck("property_id");
  const favSet = new Set(favourites);

  const result = properties.map((p) => ({
    ...p,
    is_favourite: favSet.has(p.id),
  }));

  return res.json({ properties: result });
});

module.exports = router;
