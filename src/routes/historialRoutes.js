const express = require("express");

function obtenerUsuarioId(req) {
  return req.usuario?.id || req.usuario?.usuarioId || req.usuarioId;
}

function crearHistorialRoutes(historialService) {
  const router = express.Router();

  router.get("/", async (req, res) => {
    const usuarioId = obtenerUsuarioId(req);
    const historial = await historialService.obtenerHistorial(usuarioId, {
      computador: req.query.computador
    });
    res.json(historial);
  });

  router.get("/:id", async (req, res) => {
    const usuarioId = obtenerUsuarioId(req);
    const sesion = await historialService.obtenerSesionFinalizadaPorId(
      req.params.id,
      usuarioId
    );
    res.json(sesion);
  });

  return router;
}

module.exports = crearHistorialRoutes;