const QRCode = require("qrcode");

async function generarQR(texto) {
  return QRCode.toDataURL(texto);
}

module.exports = {
  generarQR,
};
