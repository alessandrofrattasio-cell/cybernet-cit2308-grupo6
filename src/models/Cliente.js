let mongoose = require("mongoose");

let esquemaCliente = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
    rut: { type: String, required: true, trim: true },
    computador: { type: String, required: true, trim: true }
});

module.exports = mongoose.model("Cliente", esquemaCliente);