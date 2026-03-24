function ventasResumen(_req, res) {
  res.json({
    totalVentas: 0,
    ticketPromedio: 0,
    fecha: new Date().toISOString(),
  });
}

module.exports = {
  ventasResumen,
};
