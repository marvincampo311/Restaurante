const { Router } = require("express");
const controller = require("../controllers/menu.controller");

const router = Router();

router.get("/publico", controller.listMenuPublico);

module.exports = router;
