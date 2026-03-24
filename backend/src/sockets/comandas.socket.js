module.exports = function registerComandasSocket(io, socket) {
  socket.on("comanda:crear", (payload) => {
    io.emit("comanda:nueva", payload);
  });

  socket.on("comanda:estado", (payload) => {
    io.emit("comanda:actualizada", payload);
  });
};
