const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const defaultUsuarioRepository = require("../repositories/usuarioRepository");

class UsuarioService {
  constructor(usuarioRepository = defaultUsuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }

  async registrar({ nombre, usuario, correo, contrasena }) {
    const correoExistente = await this.usuarioRepository.buscarPorEmail(correo);
    const usuarioExistente = await this.usuarioRepository.buscarPorUsuario(usuario);

    if (correoExistente || usuarioExistente) {
      const err = new Error("Ya existe un usuario con ese correo o nombre de usuario");
      err.statusCode = 409;
      throw err;
    }

    const contrasenaHash = await bcrypt.hash(contrasena, 10);
    const usuarioCreado = await this.usuarioRepository.crearUsuario({
      nombre,
      usuario,
      correo,
      contrasena: contrasenaHash,
    });

    return {
      id: usuarioCreado._id.toString(),
      nombre: usuarioCreado.nombre,
      usuario: usuarioCreado.usuario,
      correo: usuarioCreado.correo,
    };
  }

  async login(nombreUsuario, contrasena) {
    const usuario = await this.usuarioRepository.buscarPorIdentificador(nombreUsuario);

    if (!usuario || !(await bcrypt.compare(contrasena, usuario.contrasena))) {
      const err = new Error("Usuario o contraseña incorrectos");
      err.statusCode = 401;
      throw err;
    }

    const token = jwt.sign(
      { id: usuario._id.toString(), rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    return {
      token,
      usuario: {
        id: usuario._id.toString(),
        nombre: usuario.nombre,
        usuario: usuario.usuario,
        correo: usuario.correo,
      },
    };
  }
}

module.exports = UsuarioService;
