const jwt = require("jsonwebtoken");
const ErrorApp = require("../errors/ErrorApp");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new ErrorApp("Token no proporcionado", 401));
  }

  const token = authHeader.split(" ")[1];
  let payload;

  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return next(new ErrorApp("Token inválido o expirado", 401));
  }

  const userId = payload.id || payload._id || payload.sub;

  if (!userId) {
    return next(new ErrorApp("Token sin identificador de usuario", 401));
  }

  req.usuario = {
    id: userId,
    rol: payload.rol,
  };

  return next();
}

module.exports = authMiddleware;
