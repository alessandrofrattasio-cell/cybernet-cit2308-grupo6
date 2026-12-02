const mongoose = require("mongoose");

async function conectarMongo(mongoUri) {
  await mongoose.connect(mongoUri);
  console.log("MongoDB conectado");
}

module.exports = { conectarMongo };
