# CyberNet

Plataforma web para administrar un cibercafé. Backend con Node.js, Express, MongoDB (Mongoose) y JWT, desplegado en EC2 con Nginx, integrado con el frontend dinámico en Alpine.js y PWA.

## Integrantes

- **Alessandro Frattasio**: Usuarios (login y registro) + Computadores
- **Vicente Encina**: Clientes + Sesiones
- **Kaled Quijón**: Servicios adicionales + Historial + Resumen

## IP elástica y URL pública

La aplicación está desplegada en una instancia EC2 de AWS con IP elástica (fija): **34.204.130.78**

- URL pública: `http://34.204.130.78/login.html`
- Raíz del frontend: `http://34.204.130.78/`
- Base de la API REST: `http://34.204.130.78/api/`

## Variables de entorno y usuario de prueba

El repositorio incluye un archivo `.env.example` sin secretos con las variables necesarias para ejecutar la aplicación:

- `MONGODB_URI`: cadena de conexión a MongoDB (Atlas o instancia local).
- `JWT_SECRET`: clave secreta utilizada para firmar y verificar los tokens JWT.
- `PORT`: puerto en el que escucha el servidor Node.js / Express.

**Usuario de prueba para verificación:**
- **Correo:** `cybertest-64357802200@example.test` (o usuario `cybertest64357802200`)
- **Contraseña:** `CyberNet-Integration-Test-2026!`

## Cómo correr el proyecto

**En el servidor (EC2 + Nginx):** la aplicación está servida por Nginx con proxy inverso hacia `/api/` y ejecutándose como servicio con reinicio automático. Se accede en `http://34.204.130.78/login.html`. Para actualizarla, se conecta por SSH a la instancia, se actualiza el código desde el repositorio y se reinicia el servicio correspondiente.

**En local (desarrollo y pruebas):**
1. Clonar el repositorio y entrar a la carpeta del proyecto.
2. Instalar dependencias con `npm ci` (o `npm install`).
3. Copiar `.env.example` a `.env` y configurar `MONGODB_URI`, `JWT_SECRET` y `PORT`.
4. Iniciar el servidor con `npm start` (o `node server.js`).
5. Abrir `http://localhost:3000/login.html` (o el puerto configurado en `PORT`) en el navegador.

## Catálogo de endpoints

Todas las rutas devuelven JSON. Todos los errores tienen la forma `{ "error": "mensaje" }`. Las rutas marcadas con **Token** requieren el header `Authorization: Bearer <token>` (el token se obtiene en el login) y solo operan sobre los datos del usuario autenticado.

### Autenticación (público)

| Método y URL | Cuerpo | Éxito | Errores |
|---|---|---|---|
| `POST /api/auth/registro` | `{ "nombre", "rut", "usuario", "correo", "contrasena" }` | `201` datos del usuario, sin contraseña | `400` datos inválidos, `409` correo o usuario ya existe |
| `POST /api/auth/login` | `{ "nombreUsuario", "contrasena" }` (`nombreUsuario` puede ser el usuario o el correo) | `200` `{ "token", "usuario" }` | `400` faltan datos, `401` credenciales incorrectas |

### Clientes (Token)

| Método y URL | Cuerpo | Éxito | Errores |
|---|---|---|---|
| `GET /api/clientes` | no lleva | `200` lista de clientes del usuario | `401` |
| `GET /api/clientes/:id` | no lleva | `200` cliente | `400` id mal formado, `401`, `403` cliente de otro usuario, `404` |
| `POST /api/clientes` | `{ "nombre", "rut", "computador" }` | `201` cliente creado, header `Location` | `400` datos inválidos, `401`, `409` RUT duplicado |
| `PUT /api/clientes/:id` | `{ "nombre", "rut", "computador" }` (reemplaza el cliente completo) | `200` cliente | `400`, `401`, `403`, `404`, `409` |
| `PATCH /api/clientes/:id` | uno o más de `nombre`, `rut`, `computador` | `200` cliente | `400`, `401`, `403`, `404`, `409` |
| `DELETE /api/clientes/:id` | no lleva | `204` sin contenido | `400`, `401`, `403`, `404` |

### Sesiones (Token)

| Método y URL | Cuerpo | Éxito | Errores |
|---|---|---|---|
| `GET /api/sesiones` | no lleva | `200` lista de sesiones del usuario | `401` |
| `GET /api/sesiones/:id` | no lleva | `200` sesión | `400`, `401`, `403`, `404` |
| `POST /api/sesiones` | `{ "clienteId" }` (el servidor pone hora de inicio, tarifa y estado `activa`) | `201` sesión creada, header `Location` | `400`, `401`, `403` cliente de otro usuario, `404` cliente no existe, `409` el computador ya tiene una sesión activa |
| `PATCH /api/sesiones/:id` | `{ "estado": "finalizada" }` (el servidor calcula hora de fin y monto) | `200` sesión | `400`, `401`, `403`, `404`, `409` ya estaba finalizada |
| `DELETE /api/sesiones/:id` | no lleva | `204` sin contenido | `400`, `401`, `403`, `404` |

### Servicios adicionales (Token)

| Método y URL | Cuerpo | Éxito | Errores |
|---|---|---|---|
| `GET /api/servicios` | no lleva | `200` lista | `401` |
| `GET /api/servicios/:id` | no lleva | `200` servicio | `400`, `401`, `403`, `404` |
| `POST /api/servicios` | `{ "computador", "servicio", "cantidad" }` | `201` servicio creado, header `Location` | `400`, `401` |
| `PUT /api/servicios/:id` | `{ "computador", "servicio", "cantidad" }` (reemplaza el servicio completo) | `200` servicio | `400`, `401`, `403`, `404` |
| `PATCH /api/servicios/:id` | uno o más de `computador`, `servicio`, `cantidad` | `200` servicio | `400`, `401`, `403`, `404` |
| `DELETE /api/servicios/:id` | no lleva | `204` sin contenido | `400`, `401`, `403`, `404` |

### Historial y resumen (Token, solo lectura)

| Método y URL | Cuerpo | Éxito | Errores |
|---|---|---|---|
| `GET /api/historial` | no lleva (opcional `?computador=PC 01` para filtrar) | `200` lista de sesiones finalizadas | `401` |
| `GET /api/historial/:id` | no lleva | `200` sesión finalizada | `400`, `401`, `403`, `404` |
| `GET /api/resumen` | no lleva (opcional `?fecha=YYYY-MM-DD`, por defecto hoy) | `200` `{ "totalSesiones", "totalDinero", "equiposUtilizados" }`, o `null` si no hubo sesiones ese día | `400` fecha inválida, `401` |

### Códigos de error comunes

- `400`: datos inválidos, campos vacíos, id mal formado o JSON mal formado.
- `401`: falta el token, es inválido o está vencido.
- `403`: el recurso pertenece a otro usuario.
- `404`: el recurso no existe.
- `409`: dato duplicado o conflicto con una regla de negocio.
- `500`: error interno (sin detalles técnicos en la respuesta).

## Diagrama de arquitectura

```text
[ Navegador (Alpine.js / PWA) ]
        |
        |  HTTP (/ y /api/...)
        v
[ Nginx en EC2 (34.204.130.78) ]
        |
        |-- archivos estáticos -> frontend
        |-- proxy_pass /api/  -> [ Node.js / Express ]
                                       |
                                       |-- server.js (levanta servidor)
                                       |-- app.js (composition root, logger, rutas, manejo centralizado de errores)
                                       |-- Rutas (/api/* + middleware JWT)
                                       |-- Servicios (reglas de negocio)
                                       |-- Repositorios (acceso async)
                                               |
                                               v
                                       [ Modelos Mongoose -> MongoDB ]
```

## Mapa de dominios

| Dominio | Vista | Controlador | Servicio | Repositorio |
|---|---|---|---|---|
| Usuarios | `login.html`, `register.html` | `js/usuarioController.js` | `js/usuarioService.js` | `js/usuarioRepository.js` |
| Computadores | `computadores.html` | `js/computadores-controlador.js` | `js/computadores-servicio.js` | `js/computadores-repositorio.js` |
| Clientes | `clientes.html` | `js/clienteController.js` | `js/clienteService.js` | `js/clienteRepository.js` |
| Sesiones | `clientes.html` (sección Sesiones) | `js/sesionController.js` | `js/sesionService.js` | `js/sesionRepository.js` |
| Servicios adicionales | `servicios.html` | `js/servicios.controller.js` | `js/servicios.service.js` | `js/servicios.repository.js` |
| Historial | `historial.html` | `js/historial.controller.js` | `js/sesionService.js` | `js/sesionRepository.js` |
| Resumen | `resumen.html` | `js/resumen.controller.js` | `js/sesionService.js` | `js/sesionRepository.js` |

Archivos que usan todos los dominios:

- `js/repositorio.js`: clase base `Repository`, el contrato con los métodos `async`. Cada repositorio la extiende.
- `js/app.js`: único archivo que crea los repositorios y servicios y registra los componentes de Alpine.

## Video de presentación

- Link del video: https://drive.google.com/drive/folders/198BdnZWG5-Thf4cF4RGqTZVSgTptL7h_?usp=drive_link
