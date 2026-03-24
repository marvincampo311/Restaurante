function imprimirComanda(comanda) {
  const salida = [
    "=== COMANDA ===",
    `Mesa: ${comanda?.mesa ?? "-"}`,
    `Mesero: ${comanda?.mesero ?? "-"}`,
    `Fecha: ${new Date().toLocaleString()}`,
    "----------------",
  ];

  (comanda?.items || []).forEach((item) => {
    salida.push(`- ${item.cantidad}x ${item.nombre}`);
  });

  salida.push("================");
  const texto = salida.join("\n");

  // Punto central para cambiar de consola a impresora termica real.
  console.log(texto);

  return texto;
}

module.exports = {
  imprimirComanda,
};
