const ErrorApp = require("../errors/ErrorApp");

class HistorialService {
  constructor(sesionRepository) {
    this.sesionRepository = sesionRepository;
  }

  async obtenerHistorial(usuarioId, filtros = {}) {
    if (!usuarioId) {
      throw new ErrorApp("Usuario no autenticado", 401);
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
      throw new ErrorApp("Usuario no autenticado", 401);
    }

    const formatoId = /^[0-9a-fA-F]{24}$/;
    if (!formatoId.test(String(id))) {
      throw new ErrorApp("El ID de la sesión no es válido", 400);
    }

    const sesion = await this.sesionRepository.obtener(id);

    if (!sesion || sesion.estado !== "finalizada") {
      throw new ErrorApp("Sesión finalizada no encontrada", 404);
    }

    if (sesion.usuarioId !== String(usuarioId)) {
      throw new ErrorApp("No tienes permiso para acceder a esta sesión", 403);
    }

    return sesion;
  }
}

module.exports = HistorialService;
