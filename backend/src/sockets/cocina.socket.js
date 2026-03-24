module.exports = function registerCocinaSocket(io, socket) {
  socket.on("cocina:join", () => {
    socket.join("cocina");
  });

  socket.on("cocina:notificar", (payload) => {
    io.to("cocina").emit("cocina:update", payload);
  });
};
