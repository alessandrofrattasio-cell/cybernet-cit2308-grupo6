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

- **`POST /api/auth/registro`** (Público): registra un nuevo usuario con `nombre`, `rut`, `usuario`, `correo` y `contrasena` (hasheada). Responde `201` con los datos del usuario (sin contraseña), `400` ante datos inválidos o `409` si ya existe.
- **`POST /api/auth/login`** (Público): autentica con `nombreUsuario` y `contrasena`. Responde `200` con el token `JWT` y datos básicos del usuario, o `401` ante credenciales inválidas.
- **`GET /api/clientes`**, **`POST /api/clientes`**, **`GET /api/clientes/:id`**, **`PUT /api/clientes/:id`**, **`PATCH /api/clientes/:id`**, **`DELETE /api/clientes/:id`** (Requiere `Authorization: Bearer <token>`): gestión de clientes del usuario autenticado (`200`, `201` con `Location`, `204`, `400`, `401`, `403`, `404`).
- **`GET /api/sesiones`**, **`POST /api/sesiones`**, **`PATCH /api/sesiones/:id`**, **`DELETE /api/sesiones/:id`** (Requiere `Authorization: Bearer <token>`): creación, listado, finalización y eliminación de sesiones (`200`, `201` con `Location`, `204`, `400`, `401`, `409`, `404`).
- **`GET /api/servicios`**, **`POST /api/servicios`**, **`GET /api/servicios/:id`**, **`PATCH /api/servicios/:id`**, **`DELETE /api/servicios/:id`** (Requiere `Authorization: Bearer <token>`): gestión de servicios adicionales (`200`, `201`, `400`, `401`, `404`).
- **`GET /api/historial`** (Requiere `Authorization: Bearer <token>`): consulta el historial de sesiones (`200`, `401`).
- **`GET /api/resumen`** (Requiere `Authorization: Bearer <token>`): entrega el resumen de actividad y sesiones (`200`, `401`).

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

- Link del video: