const mongoose = require("mongoose");

function crearError(mensaje, status) {
  const error = new Error(mensaje);
  error.status = status;
  return error;
}

class ServicioService {
  constructor(repositorio) {
    this.repositorio = repositorio;
  }

  validarId(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw crearError("El ID del servicio no es válido", 400);
    }
  }

  validarDatosCompletos(datos) {
    if (!datos || typeof datos !== "object") {
      throw crearError("Los datos del servicio son inválidos", 400);
    }

    const computador = typeof datos.computador === "string" ? datos.computador.trim() : "";
    const servicio = typeof datos.servicio === "string" ? datos.servicio.trim() : "";
    const cantidad = Number(datos.cantidad);

    if (!computador || !servicio || !Number.isFinite(cantidad) || cantidad <= 0) {
      throw crearError("Los datos del servicio son inválidos", 400);
    }

    return { computador, servicio, cantidad };
  }

  async obtenerServicios(usuarioId) {
    return await this.repositorio.listar(usuarioId);
  }

  async obtenerServicioPorId(id, usuarioId) {
    this.validarId(id);
    const servicio = await this.repositorio.obtener(id);

    if (!servicio) {
      throw crearError("Servicio no encontrado", 404);
    }

    if (usuarioId && servicio.usuarioId !== String(usuarioId)) {
      throw crearError("No tienes permiso para acceder a este servicio", 403);
    }

    return servicio;
  }

  async agregarServicio(datos, usuarioId) {
    if (!usuarioId) {
      throw crearError("Usuario no autenticado", 401);
    }

    const datosLimpios = this.validarDatosCompletos(datos);
    return await this.repositorio.crear({
      ...datosLimpios,
      usuarioId
    });
  }

  async reemplazarServicio(id, datos, usuarioId) {
    await this.obtenerServicioPorId(id, usuarioId);
    const datosLimpios = this.validarDatosCompletos(datos);

    return await this.repositorio.reemplazar(id, {
      ...datosLimpios,
      usuarioId
    });
  }

  async modificarServicio(id, datosActualizados, usuarioId) {
    await this.obtenerServicioPorId(id, usuarioId);

    if (!datosActualizados || typeof datosActualizados !== "object") {
      throw crearError("Los datos a actualizar son inválidos", 400);
    }

    const cambios = {};

    if (datosActualizados.computador !== undefined) {
      const computador = typeof datosActualizados.computador === "string"
        ? datosActualizados.computador.trim()
        : "";
      if (!computador) {
        throw crearError("El computador no puede estar vacío", 400);
      }
      cambios.computador = computador;
    }

    if (datosActualizados.servicio !== undefined) {
      const servicio = typeof datosActualizados.servicio === "string"
        ? datosActualizados.servicio.trim()
        : "";
      if (!servicio) {
        throw crearError("El nombre del servicio no puede estar vacío", 400);
      }
      cambios.servicio = servicio;
    }

    if (datosActualizados.cantidad !== undefined) {
      const cantidad = Number(datosActualizados.cantidad);
      if (!Number.isFinite(cantidad) || cantidad <= 0) {
        throw crearError("La cantidad debe ser un número mayor a 0", 400);
      }
      cambios.cantidad = cantidad;
    }

    if (Object.keys(cambios).length === 0) {
      throw crearError("No se enviaron campos válidos para actualizar", 400);
    }

    return await this.repositorio.actualizar(id, cambios);
  }

  async borrarServicio(id, usuarioId) {
    await this.obtenerServicioPorId(id, usuarioId);
    return await this.repositorio.eliminar(id);
  }
}

module.exports = ServicioService;