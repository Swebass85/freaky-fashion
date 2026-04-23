var express = require("express");
var router = express.Router();
const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./data/freakyfashionn.db", {
  verbose: console.log,
});

router.get("/about", (req, res) => {
  res.render("about");
});

router.get("/addNewProduct", (req, res) => {
  res.render("addNewProduct");
});

router.get("/administration", (req, res) => {
  res.render("administration");
});

router.get("/checkout", (req, res) => {
  res.render("checkout");
});

router.get("/product", (req, res) => {
  res.render("product");
});

//Link to other pages/
router.get("/", (req, res) => {
  db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) {
      console.error(err);
      return res.send("Database error");
    }

    res.render("index", {
      title: "Freaky Fashion",
      products: rows,
    });
  });
});

module.exports = router;
