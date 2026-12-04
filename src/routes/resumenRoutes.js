const express = require("express");

function crearResumenRoutes(resumenService) {
  const router = express.Router();

  router.get("/", async (req, res) => {
    const usuarioId = req.usuario.id;
    const resumen = await resumenService.obtenerResumenDiario(usuarioId, req.query.fecha);
    res.json(resumen);
  });

  return router;
}

module.exports = crearResumenRoutes;