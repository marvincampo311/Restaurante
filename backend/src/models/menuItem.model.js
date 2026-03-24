const db = require("../config/database");

async function listPublicItems() {
  const result = await db.query(
    "SELECT * FROM menu_items WHERE disponible = true ORDER BY categoria, nombre"
  );
  return result.rows;
}

module.exports = {
  listPublicItems,
};
