const { Router } = require("express");
const controller = require("../controllers/mesas.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = Router();

router.get("/", authMiddleware, controller.listMesas);

module.exports = router;
