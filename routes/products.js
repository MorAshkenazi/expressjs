const express = require("express");
const router = express.Router();

// get all products
router.get("/", (req, res) => {
  res.send("all products");
});

// get product by id
router.get("/:id", (req, res) => {
  res.send(`product no ${req.params.id} details`);
});

// add new product
router.post("/", (req, res) => {
  res.send(req.body);
});

// update product
router.put("/:id", (req, res) => {
  res.send(`product no. ${req.params.id} updated successfully!`);
});

// delete product
router.delete("/:id", (req, res) => {
  res.send(`product no. ${req.params.id} deleted successfully!`);
});

module.exports = router;
