const mongoose = require("mongoose");

const servicioSchema = new mongoose.Schema(
  {
    computador: {
      type: String,
      required: true,
      trim: true
    },
    servicio: {
      type: String,
      required: true,
      trim: true
    },
    cantidad: {
      type: Number,
      required: true,
      min: 1
    },
    usuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    }
  },
  {
    versionKey: false,
    toJSON: {
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        if (ret.usuarioId) {
          ret.usuarioId = ret.usuarioId.toString();
        }
        delete ret._id;
        return ret;
      }
    }
  }
);

module.exports = mongoose.model("Servicio", servicioSchema);