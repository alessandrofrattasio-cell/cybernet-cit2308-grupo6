(function () {
  const TOKEN_KEY = "cybernet_token";

  window.guardarToken = function (token) {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    }
  };

  window.obtenerToken = function () {
    return localStorage.getItem(TOKEN_KEY);
  };

  window.limpiarToken = function () {
    localStorage.removeItem(TOKEN_KEY);
  };
})();
