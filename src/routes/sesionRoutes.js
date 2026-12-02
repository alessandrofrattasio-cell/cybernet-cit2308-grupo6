let express = require("express");

function crearRouterSesiones(servicio) {
    let router = express.Router();
    router.get("/", async function (req, res, next) {
        try {
            let sesiones = await servicio.listar(req.usuario.id);
            res.status(200).json(sesiones);
        } catch (error) {
            next(error);
        }
    });
    router.get("/:id", async function (req, res, next) {
        try {
            let sesion = await servicio.obtener(req.params.id, req.usuario.id);
            res.status(200).json(sesion);
        } catch (error) {
            next(error);
        }
    });
    router.post("/", async function (req, res, next) {
        try {
            let sesion = await servicio.crear(req.body, req.usuario.id);
            res.status(201).location("/api/sesiones/" + sesion.id).json(sesion);
        } catch (error) {
            next(error);
        }
    });
    router.patch("/:id", async function (req, res, next) {
        try {
            let sesion = await servicio.actualizar(req.params.id, req.body, req.usuario.id);
            res.status(200).json(sesion);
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

module.exports = crearRouterSesiones;