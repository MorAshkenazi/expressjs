const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    // 1. get the token from request header
    const token = req.header("Authorization");
    if (!token) return res.status(401).send("Access denied. No token provided");

    // 2. check token & save payload in the request object
    req.payload = jwt.verify(token, process.env.JWTKEY);

    next();
  } catch (error) {
    res.status(400).send("Invalid token");
  }
};
