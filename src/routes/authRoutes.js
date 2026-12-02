const express = require("express");
const UsuarioService = require("../services/usuarioService");

const router = express.Router();
const authService = new UsuarioService();

router.post("/registro", async (req, res, next) => {
  const { nombre, usuario, correo, contrasena } = req.body || {};

  if (![nombre, usuario, correo, contrasena].every(
    (valor) => typeof valor === "string" && valor.trim()
  )) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  try {
    const usuarioCreado = await authService.registrar({
      nombre,
      usuario,
      correo,
      contrasena,
    });
    return res.status(201).json(usuarioCreado);
  } catch (err) {
    return next(err);
  }
});

router.post("/login", async (req, res, next) => {
  const { nombreUsuario, contrasena } = req.body || {};

  if (
    typeof nombreUsuario !== "string" ||
    !nombreUsuario.trim() ||
    typeof contrasena !== "string" ||
    !contrasena
  ) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  try {
    const resultado = await authService.login(nombreUsuario, contrasena);
    return res.status(200).json(resultado);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
