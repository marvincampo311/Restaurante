const db = require("../config/database");

async function createLog(action, payload = {}) {
  await db.query(
    "INSERT INTO historial (accion, payload) VALUES ($1, $2)",
    [action, payload]
  );
}

module.exports = {
  createLog,
};
