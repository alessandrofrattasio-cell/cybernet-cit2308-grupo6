function crearError(mensaje, status) {
  const error = new Error(mensaje);
  error.status = status;
  return error;
}

function parsearFechaObjetivo(fechaTexto) {
  if (!fechaTexto) {
    return new Date();
  }

  const coincidencia = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(fechaTexto).trim());
  if (!coincidencia) {
    throw crearError("Formato de fecha inválido. Usa YYYY-MM-DD", 400);
  }

  const anio = Number(coincidencia[1]);
  const mes = Number(coincidencia[2]);
  const dia = Number(coincidencia[3]);
  const fecha = new Date(anio, mes - 1, dia);

  if (
    fecha.getFullYear() !== anio ||
    fecha.getMonth() !== mes - 1 ||
    fecha.getDate() !== dia
  ) {
    throw crearError("La fecha indicada no existe", 400);
  }

  return fecha;
}

class ResumenService {
  constructor(sesionRepository) {
    this.sesionRepository = sesionRepository;
  }

  async obtenerResumenDiario(usuarioId, fechaTexto) {
    if (!usuarioId) {
      throw crearError("Usuario no autenticado", 401);
    }

    const fechaObjetivo = parsearFechaObjetivo(fechaTexto).toDateString();
    const sesiones = await this.sesionRepository.listar(usuarioId);

    let totalSesiones = 0;
    let totalDinero = 0;
    const equipos = new Set();

    for (const sesion of sesiones) {
      if (sesion.estado !== "finalizada" || sesion.horaFin == null) {
        continue;
      }

      if (new Date(sesion.horaFin).toDateString() === fechaObjetivo) {
        totalSesiones += 1;
        totalDinero += Number(sesion.monto) || 0;
        equipos.add(sesion.computador);
      }
    }

    if (totalSesiones === 0) {
      return null;
    }

    return {
      totalSesiones,
      totalDinero,
      equiposUtilizados: equipos.size
    };
  }
}

module.exports = ResumenService;