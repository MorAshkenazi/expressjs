const express = require("express");
const joi = require("joi");
const User = require("../models/User");
const _ = require("lodash");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();

// joi object for check register body
const checkRegisterBody = joi.object({
  name: joi.string().required().min(2),
  email: joi.string().required().email().min(6),
  password: joi.string().required().min(8),
});

// register
router.post("/", async (req, res) => {
  try {
    // 1. joi validation
    const { error } = checkRegisterBody.validate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    // 2. check for existing user
    let user = await User.findOne({ email: req.body.email });
    if (user) return res.status(400).send("User already exists");

    // 3. create user object (model)
    user = new User(req.body);

    // 4. encrypt password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);

    await user.save();

    // 5. create token
    const token = jwt.sign(
      { email: user.email, _id: user._id },
      process.env.JWTKEY
    );

    res.status(201).send(token);
  } catch (error) {
    console.log(error);
  }
});

module.exports = router;
