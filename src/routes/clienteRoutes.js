let express = require("express");

function crearRouterClientes(servicio) {
    let router = express.Router();
    router.get("/", async function (req, res, next) {
        try {
            let clientes = await servicio.listar(req.usuario.id);
            res.status(200).json(clientes);
        } catch (error) {
            next(error);
        }
    });
    router.get("/:id", async function (req, res, next) {
        try {
            let cliente = await servicio.obtener(req.params.id, req.usuario.id);
            res.status(200).json(cliente);
        } catch (error) {
            next(error);
        }
    });
    router.post("/", async function (req, res, next) {
        try {
            let cliente = await servicio.crear(req.body, req.usuario.id);
            res.status(201).location("/api/clientes/" + cliente.id).json(cliente);
        } catch (error) {
            next(error);
        }
    });
    router.put("/:id", async function (req, res, next) {
        try {
            let cliente = await servicio.reemplazar(req.params.id, req.body, req.usuario.id);
            res.status(200).json(cliente);
        } catch (error) {
            next(error);
        }
    });
    router.patch("/:id", async function (req, res, next) {
        try {
            let cliente = await servicio.actualizar(req.params.id, req.body, req.usuario.id);
            res.status(200).json(cliente);
        } catch (error) {
            next(error);
        }
    });
    router.delete("/:id", async function (req, res, next) {
        try {
            await servicio.eliminar(req.params.id, req.usuario.id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    });
    return router;
}

module.exports = crearRouterClientes;