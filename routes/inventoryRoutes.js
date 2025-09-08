import express from "express";
import db from "../config/db.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all items
router.get("/", verifyToken, (req, res) => {
  db.query("SELECT * FROM inventory", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Add item
router.post("/", verifyToken, (req, res) => {
  const { date, inventoryNumber, itemName, technicalOfficer, description, inStock, complete } = req.body;
  db.query(
    "INSERT INTO inventory (date, inventoryNumber, itemName, technicalOfficer, description, inStock, complete) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [date, inventoryNumber, itemName, technicalOfficer, description, inStock, complete],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Item added successfully!" });
    }
  );
});

export default router;
