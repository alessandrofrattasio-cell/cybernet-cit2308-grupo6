const express = require("express");
const logger = require("./src/middleware/logger");
const errorHandler = require("./src/middleware/errorHandler");
const usuarioRepository = require("./src/repositories/usuarioRepository");
const UsuarioService = require("./src/services/usuarioService");
const crearAuthRouter = require("./src/routes/authRoutes");
let authMiddleware = require("./src/middleware/authMiddleware");
let ClienteRepositoryMongo = require("./src/repositories/clienteRepositoryMongo");
let ClienteService = require("./src/services/clienteService");
let crearRouterClientes = require("./src/routes/clienteRoutes");
let SesionRepositoryMongo = require("./src/repositories/sesionRepositoryMongo");
let SesionService = require("./src/services/sesionService");
let crearRouterSesiones = require("./src/routes/sesionRoutes");

const app = express();

app.use(express.json());
app.use(logger);

app.get("/api", (req, res) => {
  res.json({ message: "CyberNet API" });
});

const usuarioService = new UsuarioService(usuarioRepository);
app.use("/api/auth", crearAuthRouter(usuarioService));

let clienteRepo = new ClienteRepositoryMongo();
let clienteService = new ClienteService(clienteRepo);
app.use("/api/clientes", authMiddleware, crearRouterClientes(clienteService));

let sesionRepo = new SesionRepositoryMongo();
let sesionService = new SesionService(sesionRepo, clienteRepo);
app.use("/api/sesiones", authMiddleware, crearRouterSesiones(sesionService));

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.use(errorHandler);

module.exports = app;