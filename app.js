const express = require("express");
const logger = require("./src/middleware/logger");
const errorHandler = require("./src/middleware/errorHandler");
let authMiddleware = require("./src/middleware/authMiddleware");
let ClienteRepositoryMongo = require("./src/repositories/clienteRepositoryMongo");
let ClienteService = require("./src/services/clienteService");
let crearRouterClientes = require("./src/routes/clienteRoutes");

const app = express();

app.use(express.json());
app.use(logger);

app.get("/api", (req, res) => {
  res.json({ message: "CyberNet API" });
});

let clienteRepo = new ClienteRepositoryMongo();
let clienteService = new ClienteService(clienteRepo);

app.use("/api/clientes", authMiddleware, crearRouterClientes(clienteService));
app.use((req, res) => {
  res.status(404).json({ error: "Recurso no encontrado" });
});

app.use(errorHandler);

module.exports = app;
