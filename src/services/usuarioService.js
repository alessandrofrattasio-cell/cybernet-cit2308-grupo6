const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const ErrorApp = require("../errors/ErrorApp");
const defaultUsuarioRepository = require("../repositories/usuarioRepository");

class UsuarioService {
  constructor(usuarioRepository = defaultUsuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }

  async registrar(datos) {
    const campos = ["nombre", "rut", "usuario", "correo", "contrasena"];

    if (
      !datos ||
      typeof datos !== "object" ||
      Array.isArray(datos) ||
      !campos.every((campo) => typeof datos[campo] === "string" && datos[campo].trim())
    ) {
      throw new ErrorApp("Debes enviar nombre, rut, usuario, correo y contrasena", 400);
    }

    const nombre = datos.nombre.trim();
    const rut = datos.rut.trim();
    const usuario = datos.usuario.trim().toLowerCase();
    const correo = datos.correo.trim().toLowerCase();
    const contrasena = datos.contrasena;
    const correoExistente = await this.usuarioRepository.buscarPorEmail(correo);
    const usuarioExistente = await this.usuarioRepository.buscarPorUsuario(usuario);

    if (correoExistente || usuarioExistente) {
      throw new ErrorApp("Ya existe un usuario con ese correo o nombre de usuario", 409);
    }

    const contrasenaHash = await bcrypt.hash(contrasena, 10);
    const usuarioCreado = await this.usuarioRepository.crearUsuario({
      nombre,
      rut,
      usuario,
      correo,
      contrasena: contrasenaHash,
    });

    return {
      id: usuarioCreado._id.toString(),
      nombre: usuarioCreado.nombre,
      rut: usuarioCreado.rut,
      usuario: usuarioCreado.usuario,
      correo: usuarioCreado.correo,
    };
  }

  async login(datos) {
    if (
      !datos ||
      typeof datos !== "object" ||
      Array.isArray(datos) ||
      typeof datos.nombreUsuario !== "string" ||
      !datos.nombreUsuario.trim() ||
      typeof datos.contrasena !== "string" ||
      !datos.contrasena
    ) {
      throw new ErrorApp("Debes enviar nombreUsuario y contrasena", 400);
    }

    const nombreUsuario = datos.nombreUsuario.trim();
    const contrasena = datos.contrasena;
    const usuario = await this.usuarioRepository.buscarPorIdentificador(nombreUsuario);

    if (!usuario || !(await bcrypt.compare(contrasena, usuario.contrasena))) {
      throw new ErrorApp("Usuario o contraseña incorrectos", 401);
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
