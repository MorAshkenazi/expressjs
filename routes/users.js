// express router

const express = require("express");
// הראוטר מאפשר לטפל בבקשות מחוץ לקובץ אינדקס (שרת ראשי)
const router = express.Router();

// route
// parameter in url
// localhost:8000/users/5
router.get("/:id", (req, res) => {
  res.send(req.params.id);
});

// route
// add new user
// localhost:8000/users
router.post("/", (req, res) => {
  res.status(201).send(req.body);
});

// route
// update user by id
// localhost:8000/users/7
router.put("/:id", (req, res) => {
  res.send({ ...req.body, ...req.params });
});

// route
// delete user by id
// localhost:8000/users/id
router.delete("/:id", (req, res) => {
  res.send(`User number ${req.params.id} was deleted successfully!`);
});

module.exports = router;
