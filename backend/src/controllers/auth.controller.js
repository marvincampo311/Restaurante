const jwt = require("jsonwebtoken");

function login(req, res) {
  const { email } = req.body;
  const token = jwt.sign({ email, rol: "mesero" }, process.env.JWT_SECRET || "dev-secret", {
    expiresIn: "8h",
  });
  res.json({ token });
}

function logout(_req, res) {
  res.json({ ok: true, message: "Sesion cerrada" });
}

function me(req, res) {
  res.json({ user: req.user || null });
}

module.exports = {
  login,
  logout,
  me,
};
