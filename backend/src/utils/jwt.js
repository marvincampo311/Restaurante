const jwt = require("jsonwebtoken");

function signToken(payload, expiresIn = "8h") {
  return jwt.sign(payload, process.env.JWT_SECRET || "dev-secret", { expiresIn });
}

function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET || "dev-secret");
}

module.exports = {
  signToken,
  verifyToken,
};
