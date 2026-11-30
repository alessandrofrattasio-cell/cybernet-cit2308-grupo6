const mongoose = require("mongoose");

const sesionSchema = new mongoose.Schema(
  {
    clienteId: {
      type: String,
      required: true,
      trim: true
    },
    clienteNombre: {
      type: String,
      required: true,
      trim: true
    },
    computador: {
      type: String,
      required: true,
      trim: true
    },
    horaInicio: {
      type: Number,
      required: true
    },
    horaFin: {
      type: Number,
      default: null
    },
    tarifa: {
      type: Number,
      required: true,
      default: 1000,
      min: 0
    },
    estado: {
      type: String,
      enum: ["activa", "finalizada"],
      default: "activa"
    },
    monto: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  {
    versionKey: false,
    toJSON: {
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        return ret;
      }
    }
  }
);

module.exports = mongoose.model("Sesion", sesionSchema);