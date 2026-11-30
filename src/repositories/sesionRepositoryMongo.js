let Repository = require("./repository");
let Sesion = require("../models/Sesion");

function convertir(documento) {
    if (documento === null) {
        return null;
    }
    let objeto = documento.toObject();
    objeto.id = objeto._id.toString();
    objeto.clienteId = objeto.clienteId.toString();
    objeto.usuarioId = objeto.usuarioId.toString();
    delete objeto._id;
    delete objeto.__v;
    return objeto;
}

class SesionRepositoryMongo extends Repository {
    async listar(usuarioId) {
        let documentos = await Sesion.find({ usuarioId: usuarioId });
        let resultado = [];
        for (let i = 0; i < documentos.length; i++) {
            resultado.push(convertir(documentos[i]));
        }
        return resultado;
    }
    async obtener(id) {
        let documento = await Sesion.findById(id);
        return convertir(documento);
    }
    async buscarActivaPorComputador(computador){
        let documento = await Sesion.findOne({ computador: computador, estado: "activa" });
        return convertir(documento);
    }    
    async crear(datos) {
        let documento = await Sesion.create(datos);
        return convertir(documento);
    }
    async reemplazar(id, datos) {
        let documento = await Sesion.findOneAndReplace({ _id: id }, datos, { new: true, runValidators: true });
        return convertir(documento);
    }
    async actualizar(id, datos) {
        let documento = await Sesion.findByIdAndUpdate(id, { $set: datos }, { new: true, runValidators: true });
        return convertir(documento);
    }
    async eliminar(id) {
        let documento = await Sesion.findByIdAndDelete(id);
        return convertir(documento);
    }
}

module.exports = SesionRepositoryMongo;