const MenuItemModel = require("../models/menuItem.model");

async function listMenuPublico(_req, res, next) {
  try {
    const data = await MenuItemModel.listPublicItems();
    res.json(data);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listMenuPublico,
};
