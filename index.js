// import express function
const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");

// import users router
const users = require("./routes/users");
const products = require("./routes/products");
const employees = require("./routes/employees");
const register = require("./routes/register");
const login = require("./routes/login");
const profile = require("./routes/profile");

// create express app by using express function
const app = express();

// define port for server side
const port = process.env.PORT || 8000;

mongoose
  .connect(process.env.DB)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const loggerMiddleware = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

app.use(loggerMiddleware);

// body in json
app.use(express.json());

// localhost:8000/api/users
app.use("/api/users", users);
app.use("/api/products", products);
app.use("/api/employees", employees);
app.use("/api/register", register);
app.use("/api/login", login);
app.use("/api/profile", profile);

// route
// localhost:8000
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// route
// localhost:8000/about
app.get("/about", (req, res) => {
  res.send("About page");
});

// route
// get profile
// localhost:8000/profile
app.get("/profile", (req, res) => {
  res.sendFile(__dirname + "/profile.html");
});

// global route - wild card *
app.get(/(.*)/, (req, res) => {
  res.status(404).send("404 - Page not found");
});

// connect the app to the port
app.listen(port, () => console.log("Server started on port", port));
