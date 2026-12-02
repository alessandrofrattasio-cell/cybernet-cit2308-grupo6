const Usuario = require("../models/Usuario");

async function buscarPorEmail(email) {
  return Usuario.findOne({ correo: email });
}

async function buscarPorUsuario(usuario) {
  return Usuario.findOne({ usuario });
}

async function buscarPorIdentificador(identificador) {
  return Usuario.findOne({
    $or: [{ correo: identificador }, { usuario: identificador }],
  });
}

async function crearUsuario(datos) {
  const usuario = new Usuario(datos);
  return usuario.save();
}

module.exports = {
  buscarPorEmail,
  buscarPorUsuario,
  buscarPorIdentificador,
  crearUsuario,
};
