const express = require("express");

function crearAuthRouter(authService) {
  const router = express.Router();

  router.post("/registro", async (req, res, next) => {
    try {
      const usuarioCreado = await authService.registrar(req.body);
      return res.status(201).json(usuarioCreado);
    } catch (err) {
      return next(err);
    }
  });

  router.post("/login", async (req, res, next) => {
    try {
      const resultado = await authService.login(req.body);
      return res.status(200).json(resultado);
    } catch (err) {
      return next(err);
    }
  });

  return router;
}

module.exports = crearAuthRouter;
