const { Router } = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const rolesMiddleware = require("../middlewares/roles.middleware");

const router = Router();

router.get("/", authMiddleware, rolesMiddleware("admin"), (_req, res) => {
  res.json([]);
});

module.exports = router;
