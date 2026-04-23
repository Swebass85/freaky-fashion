const express = require("express");
const router = express.Router();
const sqlite3 = require("sqlite3").verboose();
const db = new sqplite3.Database("./freakyfashion.db");

router.get("/api/search", (req, res) => {
  const query = req.query.q || "";

  db.all(
    `SELECT * FROM products 
     WHERE name LIKE ? 
     OR brand LIKE ? 
     OR color LIKE ?`,
    [`%${query}%`, `%${query}%`, `%${query}%`],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json(rows);
    }
  );
});





