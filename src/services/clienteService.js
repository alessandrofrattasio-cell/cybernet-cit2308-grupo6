let ErrorApp = require("../errors/ErrorApp");

class ClienteService {
    constructor(repositorio) {
        this.repositorio = repositorio;
    }
    verificarDueno(cliente, usuarioId) {
        if (cliente === null) {
            throw new ErrorApp("El cliente no existe", 404);
        }
        if (cliente.usuarioId !== String(usuarioId)) {
            throw new ErrorApp("No tienes permiso para este cliente", 403);
        }
    }
    async listar(usuarioId) {
        return await this.repositorio.listar(usuarioId);
    }
    async obtener(id, usuarioId) {
        let cliente = await this.repositorio.obtener(id);
        this.verificarDueno(cliente, usuarioId);
        return cliente;
    }
        validarCuerpo(datos) {
        if (datos === undefined || datos === null || typeof datos !== "object") {
            throw new ErrorApp("El cuerpo de la petición es obligatorio", 400);
        }
    }
    limpiar(datos) {
        this.validarCuerpo(datos);
        let limpio = {};
        if (typeof datos.nombre === "string") {
            limpio.nombre = datos.nombre.trim();
        }
        if (typeof datos.rut === "string") {
            limpio.rut = datos.rut.trim();
        }
        if (typeof datos.computador === "string") {
            limpio.computador = datos.computador.trim();
        }
        return limpio;
    }
    validarCampos(limpio) {
        let formatoRut = /^[0-9]{7,8}-[0-9kK]$/;
        if (limpio.nombre !== undefined && limpio.nombre.length < 3) {
            throw new ErrorApp("El nombre debe tener al menos 3 letras", 400);
        }
        if (limpio.rut !== undefined && formatoRut.test(limpio.rut) === false) {
            throw new ErrorApp("Por favor ingresa un RUT válido (ej: 12345678-9)", 400);
        }
        if (limpio.computador !== undefined && limpio.computador === "") {
            throw new ErrorApp("Debes elegir un computador", 400);
        }
    }
    validarCompleto(limpio) {
        if (limpio.nombre === undefined || limpio.rut === undefined || limpio.computador === undefined) {
            throw new ErrorApp("Debes enviar nombre, rut y computador", 400);
        }
        this.validarCampos(limpio);
    }
    async crear(datos, usuarioId) {
        let limpio = this.limpiar(datos);
        this.validarCompleto(limpio);
        limpio.usuarioId = usuarioId;
        return await this.repositorio.crear(limpio);
    }
    async reemplazar(id, datos, usuarioId) {
        let existente = await this.repositorio.obtener(id);
        this.verificarDueno(existente, usuarioId);
        let limpio = this.limpiar(datos);
        this.validarCompleto(limpio);
        limpio.usuarioId = existente.usuarioId;
        return await this.repositorio.reemplazar(id, limpio);
    }
    async actualizar(id, datos, usuarioId) {
        let existente = await this.repositorio.obtener(id);
        this.verificarDueno(existente, usuarioId);
        let limpio = this.limpiar(datos);
        if (limpio.nombre === undefined && limpio.rut === undefined && limpio.computador === undefined) {
            throw new ErrorApp("Debes enviar al menos un campo para actualizar", 400);
        }
        this.validarCampos(limpio);
        return await this.repositorio.actualizar(id, limpio);
    }
    async eliminar(id, usuarioId) {
        let existente = await this.repositorio.obtener(id);
        this.verificarDueno(existente, usuarioId);
        return await this.repositorio.eliminar(id);
    }
}

module.exports = ClienteService;