const ComandaModel = require("../models/comanda.model");
const { getIO } = require("../config/socket");

async function listComandas(_req, res, next) {
  try {
    const data = await ComandaModel.listRecent();
    res.json(data);
  } catch (error) {
    next(error);
  }
}

function emitirNuevaComanda(req, res) {
  const io = getIO();
  io.emit("comanda:nueva", req.body);
  res.status(201).json({ ok: true, message: "Comanda emitida en tiempo real" });
}

module.exports = {
  listComandas,
  emitirNuevaComanda,
};
