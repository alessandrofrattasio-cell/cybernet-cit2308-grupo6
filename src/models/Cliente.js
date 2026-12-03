let mongoose = require("mongoose");

let esquemaCliente = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true, minlength: 3 },
    rut: { type: String, required: true, trim: true, unique: true, match: /^[0-9]{7,8}-[0-9kK]$/ },
    computador: { type: String, required: true, trim: true },
    usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true }
});

module.exports = mongoose.model("Cliente", esquemaCliente);