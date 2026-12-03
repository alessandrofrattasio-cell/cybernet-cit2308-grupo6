class LocalStorageSesionRepository extends Repository {
    constructor() {
        super();
        this.clave = "sesiones";
    }
    async listar() {
        let texto = localStorage.getItem(this.clave);
        if (texto === null) {
            return [];
        }
        return JSON.parse(texto);
    }
    async crear(sesion) {
        let sesiones = await this.listar();
        sesion.id = Date.now();
        sesiones.push(sesion);
        localStorage.setItem(this.clave, JSON.stringify(sesiones));
        return sesion;
    }
        async editar(sesion) {
        let sesiones = await this.listar();
        for (let i = 0; i < sesiones.length; i++) {
            if (sesiones[i].id === sesion.id) {
                sesiones[i] = sesion;
            }
        }
        localStorage.setItem(this.clave, JSON.stringify(sesiones));
        return sesion;
    }
    async eliminar(id) {
        let sesiones = await this.listar();
        let restantes = [];
        for (let i = 0; i < sesiones.length; i++) {
            if (sesiones[i].id !== id) {
                restantes.push(sesiones[i]);
            }
        }
        localStorage.setItem(this.clave, JSON.stringify(restantes));
    }
}

class ApiSesionRepository extends Repository {
    constructor() {
        super();
        this.baseUrl = "/api/sesiones";
    }

    cabeceras() {
        let cabeceras = { "Content-Type": "application/json" };
        let token = obtenerToken();
        if (token !== null) {
            cabeceras["Authorization"] = "Bearer " + token;
        }
        return cabeceras;
    }

    async responder(respuesta) {
        if (respuesta.status === 204) {
            return null;
        }
        let datos = await respuesta.json();
        if (respuesta.ok === false) {
            throw new Error(datos.error);
        }
        return datos;
    }

    async listar() {
        let respuesta = await fetch(this.baseUrl, { method: "GET", headers: this.cabeceras() });
        return await this.responder(respuesta);
    }

    async crear(sesion) {
        let respuesta = await fetch(this.baseUrl, { method: "POST", headers: this.cabeceras(), body: JSON.stringify(sesion) });
        return await this.responder(respuesta);
    }

    async editar(sesion) {
        let respuesta = await fetch(this.baseUrl + "/" + sesion.id, { method: "PATCH", headers: this.cabeceras(), body: JSON.stringify({ estado: sesion.estado }) });
        return await this.responder(respuesta);
    }

    async eliminar(id) {
        let respuesta = await fetch(this.baseUrl + "/" + id, { method: "DELETE", headers: this.cabeceras() });
        return await this.responder(respuesta);
    }    
}