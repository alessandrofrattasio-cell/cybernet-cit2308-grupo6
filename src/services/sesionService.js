let ErrorApp = require("../errors/ErrorApp");

class SesionService {
    constructor(repositorio, clienteRepositorio) {
        this.repositorio = repositorio;
        this.clienteRepositorio = clienteRepositorio;
        this.tarifaPorHora = 1000;
    }
    verificarDueno(sesion, usuarioId) {
        if (sesion === null) {
            throw new ErrorApp("La sesión no existe", 404);
        }
        if (sesion.usuarioId !== String(usuarioId)) {
            throw new ErrorApp("No tienes permiso para esta sesión", 403);
        }
    }
    async listar(usuarioId) {
        return await this.repositorio.listar(usuarioId);
    }
    async obtener(id, usuarioId) {
        let sesion = await this.repositorio.obtener(id);
        this.verificarDueno(sesion, usuarioId);
        return sesion;
    }
    calcularMonto(horaInicio, horaFin, tarifa) {
        let minutos = Math.ceil((horaFin - horaInicio) / 60000);
        if (minutos < 0) {
            minutos = 0;
        }
        return Math.round(minutos * tarifa / 60);
    }    
}

module.exports = SesionService;