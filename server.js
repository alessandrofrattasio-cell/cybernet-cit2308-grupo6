require("dotenv").config();

const mongoose = require("mongoose");
const app = require("./app");

const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error("Falta MONGODB_URI");
  process.exit(1);
}

async function start() {
  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB conectado");

    app.listen(port, () => {
      console.log("Escuchando en puerto", port);
    });
  } catch (err) {
    console.error("Error de conexion a MongoDB:", err.message);
    process.exit(1);
  }
}

start();