const { Router } = require("express");
const controller = require("../controllers/reportes.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = Router();

router.get("/ventas", authMiddleware, controller.ventasResumen);

module.exports = router;
