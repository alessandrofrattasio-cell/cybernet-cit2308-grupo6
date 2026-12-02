class LocalStorageClienteRepository extends Repository {
    constructor() {
        super();
        this.clave = "clientes";
    }

    async listar() {
        let texto = localStorage.getItem(this.clave);
        if (texto === null) {
            return [];
        }
        return JSON.parse(texto);
    }

    async crear(cliente) {
        let clientes = await this.listar();
        cliente.id = Date.now();
        clientes.push(cliente);
        localStorage.setItem(this.clave, JSON.stringify(clientes));
        return cliente;
    }

    async editar(cliente) {
        let clientes = await this.listar();
        for (let i = 0; i < clientes.length; i++) {
            if (clientes[i].id === cliente.id) {
                clientes[i] = cliente;
            }
        }
        localStorage.setItem(this.clave, JSON.stringify(clientes));
        return cliente;
    }

    async eliminar(id) {
        let clientes = await this.listar();
        let restantes = [];
        for (let i = 0; i < clientes.length; i++) {
            if (clientes[i].id !== id) {
                restantes.push(clientes[i]);
            }
        }
        localStorage.setItem(this.clave, JSON.stringify(restantes));
    }
}
class ApiClienteRepository extends Repository {
    constructor() {
        super();
        this.baseUrl = "/api/clientes";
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
    
    async crear(cliente) {
        let respuesta = await fetch(this.baseUrl, { method: "POST", headers: this.cabeceras(), body: JSON.stringify(cliente) });
        return await this.responder(respuesta);
    }

    async editar(cliente) {
        let respuesta = await fetch(this.baseUrl + "/" + cliente.id, { method: "PUT", headers: this.cabeceras(), body: JSON.stringify(cliente) });
        return await this.responder(respuesta);
    }

    async eliminar(id) {
        let respuesta = await fetch(this.baseUrl + "/" + id, { method: "DELETE", headers: this.cabeceras() });
        return await this.responder(respuesta)
    }
}