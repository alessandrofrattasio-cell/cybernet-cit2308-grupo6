const express = require("express");
const logger = require("./src/middleware/logger");
const errorHandler = require("./src/middleware/errorHandler");
const usuarioRepository = require("./src/repositories/usuarioRepository");
const UsuarioService = require("./src/services/usuarioService");
const crearAuthRouter = require("./src/routes/authRoutes");

const app = express();
const usuarioService = new UsuarioService(usuarioRepository);

app.use(express.json());
app.use(logger);

app.get("/api", (req, res) => {
  res.json({ message: "CyberNet API" });
});

app.use("/api/auth", crearAuthRouter(usuarioService));

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.use(errorHandler);

module.exports = app;
