window.apiRequest = async function apiRequest(endpoint, options = {}) {
  const { method = "GET", body, token } = options;
  const headers = {};

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const respuesta = await fetch(`/api${endpoint}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const texto = await respuesta.text();
  let data = {};

  if (texto) {
    try {
      data = JSON.parse(texto);
    } catch (err) {
      if (respuesta.ok) {
        throw new Error("El servidor devolvió una respuesta inválida");
      }
    }
  }

  if (!respuesta.ok) {
    throw new Error(
      data.error || data.message || `Error en la petición (HTTP ${respuesta.status})`
    );
  }

  return data;
};
