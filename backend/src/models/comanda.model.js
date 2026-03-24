const db = require("../config/database");

async function listRecent(limit = 50) {
  const result = await db.query(
    "SELECT * FROM comandas ORDER BY created_at DESC LIMIT $1",
    [limit]
  );
  return result.rows;
}

module.exports = {
  listRecent,
};
