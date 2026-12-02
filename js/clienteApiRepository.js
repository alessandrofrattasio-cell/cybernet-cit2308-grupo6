window.crearRepositorioClientesApi = function crearRepositorioClientesApi(obtenerToken) {
  return {
    async listar() {
      return window.apiRequest("/clientes", { token: obtenerToken() });
    },
    async crear(cliente) {
      return window.apiRequest("/clientes", {
        method: "POST",
        body: cliente,
        token: obtenerToken(),
      });
    },
  };
};
