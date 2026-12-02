const express = require("express");

function obtenerUsuarioId(req) {
  return req.usuario?.id || req.usuario?.usuarioId || req.usuarioId;
}

function crearResumenRoutes(resumenService) {
  const router = express.Router();

  router.get("/", async (req, res) => {
    const usuarioId = obtenerUsuarioId(req);
    const resumen = await resumenService.obtenerResumenDiario(usuarioId, req.query.fecha);
    res.json(resumen);
  });

  return router;
}

module.exports = crearResumenRoutes;