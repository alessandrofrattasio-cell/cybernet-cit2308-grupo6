const express = require("express");

function crearHistorialRoutes(historialService) {
  const router = express.Router();

  router.get("/", async (req, res) => {
    const usuarioId = req.usuario.id;
    const historial = await historialService.obtenerHistorial(usuarioId, {
      computador: req.query.computador
    });
    res.json(historial);
  });

  router.get("/:id", async (req, res) => {
    const usuarioId = req.usuario.id;
    const sesion = await historialService.obtenerSesionFinalizadaPorId(
      req.params.id,
      usuarioId
    );
    res.json(sesion);
  });

  return router;
}

module.exports = crearHistorialRoutes;