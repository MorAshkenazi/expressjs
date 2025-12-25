const express = require("express");
const joi = require("joi");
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
    // 2. check for existing user
    // 3. create user object (model)
    // 4. encrypt password
    // 5. create token
  } catch (error) {
    console.log(error);
  }
});

module.exports = router;
