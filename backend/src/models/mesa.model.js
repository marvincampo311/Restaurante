const db = require("../config/database");

async function listAll() {
  const result = await db.query("SELECT * FROM mesas ORDER BY numero ASC");
  return result.rows;
}

module.exports = {
  listAll,
};
