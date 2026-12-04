function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "JSON mal formado" });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: "Error de validación",
      detalles: Object.values(err.errors).map((e) => e.message),
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      error: "Identificador inválido",
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      error: "Registro duplicado",
      campos: Object.keys(err.keyValue || {}),
    });
  }

  const status = err.status || err.statusCode || 500;
  return res.status(status).json({
    error: status === 500 ? "Error interno del servidor" : err.message,
  });
}

module.exports = errorHandler;
