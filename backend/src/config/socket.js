const { Server } = require("socket.io");
const registerComandasSocket = require("../sockets/comandas.socket");
const registerCocinaSocket = require("../sockets/cocina.socket");

let ioInstance = null;

function initializeSocket(server) {
  ioInstance = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  ioInstance.on("connection", (socket) => {
    registerComandasSocket(ioInstance, socket);
    registerCocinaSocket(ioInstance, socket);
  });

  return ioInstance;
}

function getIO() {
  if (!ioInstance) {
    throw new Error("Socket.io no ha sido inicializado");
  }
  return ioInstance;
}

module.exports = {
  initializeSocket,
  getIO,
};
