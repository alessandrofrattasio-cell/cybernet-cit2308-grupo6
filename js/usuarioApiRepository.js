class UsuarioApiRepository {
  async registrar(usuario) {
    return window.apiRequest("/auth/registro", {
      method: "POST",
      body: {
        nombre: usuario.nombre,
        rut: usuario.rut,
        usuario: usuario.usuario,
        correo: usuario.correo,
        contrasena: usuario.contrasena,
      },
    });
  }

  async iniciarSesion(nombreUsuario, contrasena) {
    const resultado = await window.apiRequest("/auth/login", {
      method: "POST",
      body: { nombreUsuario, contrasena },
    });

    if (!resultado || typeof resultado.token !== "string" || !resultado.usuario) {
      throw new Error("Respuesta de login inválida");
    }

    window.guardarToken(resultado.token);
    return resultado.usuario;
  }
}
