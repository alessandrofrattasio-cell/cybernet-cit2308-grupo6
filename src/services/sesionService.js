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
    async crear(datos, usuarioId) {
        if (datos === undefined || datos === null || typeof datos !== "object") {
            throw new ErrorApp("El cuerpo de la petición es obligatorio", 400);
        }
        if (typeof datos.clienteId !== "string" || datos.clienteId.trim() === "") {
            throw new ErrorApp("Debes enviar el clienteId", 400);
        }
        let cliente = await this.clienteRepositorio.obtener(datos.clienteId.trim());
        if (cliente === null) {
            throw new ErrorApp("El cliente no existe", 404);
        }
        if (cliente.usuarioId !== String(usuarioId)) {
            throw new ErrorApp("No tienes permiso para este cliente", 403);
        }
        let activa = await this.repositorio.buscarActivaPorComputador(cliente.computador);
        if (activa !== null) {
            throw new ErrorApp("El computador " + cliente.computador + " ya tiene una sesión activa", 409);
        }
        let sesion = {
            clienteId: cliente.id,
            clienteNombre: cliente.nombre,
            computador: cliente.computador,
            horaInicio: Date.now(),
            horaFin: null,
            tarifa: this.tarifaPorHora,
            estado: "activa",
            monto: 0,
            usuarioId: usuarioId
        };
        return await this.repositorio.crear(sesion);
    }
    async actualizar(id, datos, usuarioId) {
        let sesion = await this.repositorio.obtener(id);
        this.verificarDueno(sesion, usuarioId);
        if (datos === undefined || datos === null || typeof datos !== "object") {
            throw new ErrorApp("El cuerpo de la petición es obligatorio", 400);
        }
        if (datos.estado !== "finalizada") {
            throw new ErrorApp("Solo se puede finalizar la sesión (estado: finalizada)", 400);
        }
        if (sesion.estado === "finalizada") {
            throw new ErrorApp("La sesión ya está finalizada", 409);
        }
        let horaFin = Date.now();
        let monto = this.calcularMonto(sesion.horaInicio, horaFin, sesion.tarifa);
        return await this.repositorio.actualizar(id, { estado: "finalizada", horaFin: horaFin, monto: monto });
    }  
    async eliminar(id, usuarioId) {
        let sesion = await this.repositorio.obtener(id);
        this.verificarDueno(sesion, usuarioId);
        return await this.repositorio.eliminar(id);
    }        
}

module.exports = SesionService;