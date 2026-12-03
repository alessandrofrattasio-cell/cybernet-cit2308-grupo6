const Repository = require("./repository");
const Usuario = require("../models/Usuario");

class UsuarioRepository extends Repository {
  async buscarPorEmail(email) {
    return Usuario.findOne({ correo: email });
  }

  async buscarPorUsuario(usuario) {
    return Usuario.findOne({ usuario });
  }

  async buscarPorIdentificador(identificador) {
    return Usuario.findOne({
      $or: [{ correo: identificador }, { usuario: identificador }],
    });
  }

  async crearUsuario(datos) {
    const usuario = new Usuario(datos);
    return usuario.save();
  }
}

module.exports = UsuarioRepository;
