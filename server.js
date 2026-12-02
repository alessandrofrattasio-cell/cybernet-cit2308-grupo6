require("dotenv").config();

const app = require("./app");
const { conectarMongo } = require("./src/repositories/conexion");

const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI;
const jwtSecret = process.env.JWT_SECRET;

if (!mongoUri) {
  console.error("Falta MONGODB_URI");
  process.exit(1);
}

if (!jwtSecret) {
  console.error("Falta JWT_SECRET");
  process.exit(1);
}

async function start() {
  try {
    await conectarMongo(mongoUri);
    app.listen(port, () => {
      console.log(`Escuchando en puerto ${port}`);
    });
  } catch (err) {
    console.error("Error de conexion a MongoDB:", err.message);
    process.exit(1);
  }
}

start();