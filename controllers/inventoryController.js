import db from "../config/db.js";

export const getInventory = (req, res) => {
  db.query("SELECT * FROM inventory", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

export const addInventory = (req, res) => {
  const { date, inventoryNumber, itemName, technicalOfficer, description, inStock, complete } = req.body;

  const sql = `INSERT INTO inventory (date, inventoryNumber, itemName, technicalOfficer, description, inStock, complete)
               VALUES (?, ?, ?, ?, ?, ?, ?)`;

  db.query(sql, [date, inventoryNumber, itemName, technicalOfficer, description, inStock, complete], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "✅ Inventory item added" });
  });
};

export const updateInventory = (req, res) => {
  const { id } = req.params;
  const { date, inventoryNumber, itemName, technicalOfficer, description, inStock, complete } = req.body;

  const sql = `UPDATE inventory SET date=?, inventoryNumber=?, itemName=?, technicalOfficer=?, description=?, inStock=?, complete=? WHERE id=?`;

  db.query(sql, [date, inventoryNumber, itemName, technicalOfficer, description, inStock, complete, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "✅ Inventory updated" });
  });
};

export const deleteInventory = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM inventory WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Inventory deleted" });
  });
};
