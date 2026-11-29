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

module.exports = mongoose.model("Servicio", servicioSchema);