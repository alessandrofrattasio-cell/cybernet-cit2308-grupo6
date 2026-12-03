let Repository = require("./repository");
let Cliente = require("../models/Cliente");

function convertir(documento) {
    if (documento === null) {
        return null;
    }
    let objeto = documento.toObject();
    objeto.id = objeto._id.toString();
    objeto.usuarioId = objeto.usuarioId.toString();
    delete objeto._id;
    delete objeto.__v;
    return objeto;
}

class ClienteRepositoryMongo extends Repository {
    async listar(usuarioId) {
        let documentos = await Cliente.find({ usuarioId: usuarioId });
        let resultado = [];
        for (let i = 0; i < documentos.length; i++) {
            resultado.push(convertir(documentos[i]));
        }
        return resultado;
    }
    async obtener(id) {
        let documento = await Cliente.findById(id);
        return convertir(documento);
    }
    async crear(datos) {
        let documento = await Cliente.create(datos);
        return convertir(documento);
    }
    async reemplazar(id, datos) {
        let documento = await Cliente.findOneAndReplace({ _id: id }, datos, { new: true, runValidators: true });
        return convertir(documento);
    }
    async actualizar(id, datos) {
        let documento = await Cliente.findByIdAndUpdate(id, { $set: datos }, { new: true, runValidators: true });
        return convertir(documento);
    }
    async eliminar(id) {
        let documento = await Cliente.findByIdAndDelete(id);
        return convertir(documento);
    }        
}

module.exports = ClienteRepositoryMongo;