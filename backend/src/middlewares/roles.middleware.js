function rolesMiddleware(...rolesPermitidos) {
  return (req, res, next) => {
    const rol = req.user?.rol;
    if (!rol || !rolesPermitidos.includes(rol)) {
      return res.status(403).json({ message: "No tienes permisos para esta accion" });
    }
    return next();
  };
}

module.exports = rolesMiddleware;
