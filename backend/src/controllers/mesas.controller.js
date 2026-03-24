const MesaModel = require("../models/mesa.model");

async function listMesas(_req, res, next) {
  try {
    const data = await MesaModel.listAll();
    res.json(data);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listMesas,
};
