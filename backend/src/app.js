const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const mesasRoutes = require("./routes/mesas.routes");
const menuRoutes = require("./routes/menu.routes");
const comandasRoutes = require("./routes/comandas.routes");
const usuariosRoutes = require("./routes/usuarios.routes");
const reportesRoutes = require("./routes/reportes.routes");
const { notFound, errorHandler } = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true, service: "restopro-backend" });
});

app.use("/api/auth", authRoutes);
app.use("/api/mesas", mesasRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/comandas", comandasRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/reportes", reportesRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
