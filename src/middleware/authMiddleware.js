const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token no proporcionado" });
  }

  const token = authHeader.split(" ")[1];
  let payload;

  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({ error: "Token inválido o expirado" });
  }

  const userId = payload.id || payload._id || payload.sub;

  if (!userId) {
    return res.status(401).json({ error: "Token sin identificador de usuario" });
  }

  req.usuario = {
    id: userId,
    rol: payload.rol,
  };

  return next();
}

module.exports = authMiddleware;
