let mongoose = require("mongoose");

let esquemaSesion = new mongoose.Schema({
    clienteId: { type: mongoose.Schema.Types.ObjectId, ref: "Cliente", required: true },
    clienteNombre: { type: String, required: true, trim: true },
    computador: { type: String, required: true, trim: true },
    horaInicio: { type: Number, required: true },
    horaFin: { type: Number, default: null },
    tarifa: { type: Number, required: true, min: 0 }
});

module.exports = mongoose.model("Sesion", esquemaSesion);