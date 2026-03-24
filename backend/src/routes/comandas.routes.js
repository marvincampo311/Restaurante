const { Router } = require("express");
const controller = require("../controllers/comandas.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = Router();

router.get("/", authMiddleware, controller.listComandas);
router.post("/", authMiddleware, controller.emitirNuevaComanda);

module.exports = router;
