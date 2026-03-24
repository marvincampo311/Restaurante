function notFound(req, res, _next) {
  res.status(404).json({ message: `Ruta no encontrada: ${req.originalUrl}` });
}

function errorHandler(err, _req, res, _next) {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Error interno del servidor",
  });
}

module.exports = {
  notFound,
  errorHandler,
};
