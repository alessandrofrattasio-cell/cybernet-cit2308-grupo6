const express = require("express");

function crearServicioRoutes(servicioService) {
  const router = express.Router();

  router.get("/", async (req, res) => {
    const usuarioId = req.usuario.id;
    const servicios = await servicioService.obtenerServicios(usuarioId);
    res.json(servicios);
  });

  router.get("/:id", async (req, res) => {
    const usuarioId = req.usuario.id;
    const servicio = await servicioService.obtenerServicioPorId(req.params.id, usuarioId);
    res.json(servicio);
  });

  router.post("/", async (req, res) => {
    const usuarioId = req.usuario.id;
    const nuevoServicio = await servicioService.agregarServicio(req.body, usuarioId);
    res.status(201).location("/api/servicios/" + nuevoServicio.id).json(nuevoServicio);
  });

  router.put("/:id", async (req, res) => {
    const usuarioId = req.usuario.id;
    const reemplazado = await servicioService.reemplazarServicio(
      req.params.id,
      req.body,
      usuarioId
    );
    res.json(reemplazado);
  });

  router.patch("/:id", async (req, res) => {
    const usuarioId = req.usuario.id;
    const actualizado = await servicioService.modificarServicio(
      req.params.id,
      req.body,
      usuarioId
    );
    res.json(actualizado);
  });

  router.delete("/:id", async (req, res) => {
    const usuarioId = req.usuario.id;
    await servicioService.borrarServicio(req.params.id, usuarioId);
    res.status(204).send();
  });

  return router;
}

module.exports = crearServicioRoutes;