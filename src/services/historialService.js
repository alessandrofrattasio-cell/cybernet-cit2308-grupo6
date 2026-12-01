const mongoose = require("mongoose");

function crearError(mensaje, status) {
  const error = new Error(mensaje);
  error.status = status;
  return error;
}

class HistorialService {
  constructor(sesionRepository) {
    this.sesionRepository = sesionRepository;
  }

  async obtenerHistorial(usuarioId, filtros = {}) {
    if (!usuarioId) {
      throw crearError("Usuario no autenticado", 401);
    }

    const sesiones = await this.sesionRepository.listar(usuarioId);
    let finalizadas = sesiones.filter((sesion) => sesion.estado === "finalizada");

    if (filtros.computador) {
      const buscado = String(filtros.computador).trim().toLowerCase();
      finalizadas = finalizadas.filter(
        (sesion) => sesion.computador.toLowerCase() === buscado
      );
    }

    return finalizadas.sort((a, b) => (b.horaFin || 0) - (a.horaFin || 0));
  }

  async obtenerSesionFinalizadaPorId(id, usuarioId) {
    if (!usuarioId) {
      throw crearError("Usuario no autenticado", 401);
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw crearError("El ID de la sesión no es válido", 400);
    }

    const sesion = await this.sesionRepository.obtener(id);

    if (!sesion || sesion.estado !== "finalizada") {
      throw crearError("Sesión finalizada no encontrada", 404);
    }

    if (sesion.usuarioId !== String(usuarioId)) {
      throw crearError("No tienes permiso para acceder a esta sesión", 403);
    }

    return sesion;
  }
}

module.exports = HistorialService;
