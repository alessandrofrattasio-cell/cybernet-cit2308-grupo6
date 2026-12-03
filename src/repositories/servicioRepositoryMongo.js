const Repository = require("./repository");
const Servicio = require("../models/Servicio");

function convertir(documento) {
  if (!documento) {
    return null;
  }
  const objeto = documento.toObject();
  objeto.id = objeto._id.toString();
  if (objeto.usuarioId) {
    objeto.usuarioId = objeto.usuarioId.toString();
  }
  delete objeto._id;
  delete objeto.__v;
  return objeto;
}

class ServicioRepositoryMongo extends Repository {
  async listar(usuarioId) {
    const filtro = usuarioId ? { usuarioId } : {};
    const documentos = await Servicio.find(filtro);
    return documentos.map(convertir);
  }

  async obtener(id) {
    const documento = await Servicio.findById(id);
    return convertir(documento);
  }

  async crear(datos) {
    const documento = await Servicio.create(datos);
    return convertir(documento);
  }

  async reemplazar(id, datos) {
    const documento = await Servicio.findOneAndReplace({ _id: id }, datos, {
      new: true,
      runValidators: true
    });
    return convertir(documento);
  }

  async actualizar(id, datos) {
    const documento = await Servicio.findByIdAndUpdate(
      id,
      { $set: datos },
      { new: true, runValidators: true }
    );
    return convertir(documento);
  }

  async eliminar(id) {
    const documento = await Servicio.findByIdAndDelete(id);
    return convertir(documento);
  }
}

module.exports = ServicioRepositoryMongo;