class ServiciosRepository extends Repository {
    constructor() {
        super();
        this.baseUrl = "/api/servicios";
    }

    obtenerHeaders() {
        const token = localStorage.getItem("token");
        const headers = {
            "Content-Type": "application/json"
        };
        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }
        return headers;
    }

    async procesarRespuesta(respuesta) {
        const datos = await respuesta.json().catch(() => null);
        if (!respuesta.ok) {
            throw new Error((datos && datos.error) || "Error en la solicitud de servicios");
        }
        return datos;
    }

    async listar() {
        const respuesta = await fetch(this.baseUrl, {
            method: "GET",
            headers: this.obtenerHeaders()
        });
        return await this.procesarRespuesta(respuesta);
    }

    async crear(servicio) {
        const respuesta = await fetch(this.baseUrl, {
            method: "POST",
            headers: this.obtenerHeaders(),
            body: JSON.stringify(servicio)
        });
        return await this.procesarRespuesta(respuesta);
    }

    async editar(id, datosActualizados) {
        const respuesta = await fetch(`${this.baseUrl}/${id}`, {
            method: "PATCH",
            headers: this.obtenerHeaders(),
            body: JSON.stringify(datosActualizados)
        });
        return await this.procesarRespuesta(respuesta);
    }

    async eliminar(id) {
        const respuesta = await fetch(`${this.baseUrl}/${id}`, {
            method: "DELETE",
            headers: this.obtenerHeaders()
        });
        return await this.procesarRespuesta(respuesta);
    }
}