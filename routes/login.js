const express = require("express");
const joi = require("joi");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const router = express.Router();

const checkLoginBody = joi.object({
  email: joi.string().required().email().min(6),
  password: joi.string().required().min(8),
});

router.post("/", async (req, res) => {
  try {
    // 1. joi validation
    const { error } = checkLoginBody.validate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    // 2. check for existing user
    let user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(400).send("Wrong email or password");

    // 3. decrypt the password & compare to user's original password
    const validPassword = await bcrypt.compare(
      req.body.password,
      user.password
    );
    if (!validPassword) return res.status(400).send("Wrong email or password");

    // 4. return token
    const token = jwt.sign(
      { email: user.email, _id: user._id },
      process.env.JWTKEY
    );
    res.status(200).send(token);
  } catch (error) {
    console.log(error);
  }
});

module.exports = router;
