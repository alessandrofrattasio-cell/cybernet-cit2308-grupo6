let mongoose = require("mongoose");

let esquemaSesion = new mongoose.Schema({
    clienteId: { type: mongoose.Schema.Types.ObjectId, ref: "Cliente", required: true },
    clienteNombre: { type: String, required: true, trim: true },
    computador: { type: String, required: true, trim: true },
    horaInicio: { type: Number, required: true },
    horaFin: { type: Number, default: null },
    tarifa: { type: Number, required: true, min: 0 },
    estado: { type: String, enum: ["activa", "finalizada"], default: "activa" },
    monto: { type: Number, default: 0, min: 0 },
    usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true }
});

module.exports = mongoose.model("Sesion", esquemaSesion);