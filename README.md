# Sistema Backend de Turnos y Reservas

Preentrega 1 del curso de Backend de Coderhouse: API REST con Node.js, Express y FileSystem.

## Tecnologías

- Node.js v24 con ESM (import / export)
- Express 5
- FileSystem (persistencia en archivos JSON)
- dotenv

## Estructura

```
src/
├── app.js
├── server.js
├── config/
│   └── env.config.js
├── routes/
│   ├── services.router.js
│   └── bookings.router.js
├── managers/
│   ├── ServiceManager.js
│   └── BookingManager.js
└── data/
    ├── services.json
    └── bookings.json
```

## Instalación

1. Clonar el repositorio
2. Instalar dependencias:

```
npm install
```

3. Crear un archivo `.env` en la raíz con:

```
PORT=8080
```

## Ejecución

Modo desarrollo (se reinicia solo al guardar):

```
npm run dev
```

Modo producción:

```
npm start
```

El servidor queda en http://localhost:8080

## Endpoints

### Services

- `GET /api/services`: devuelve todos los servicios
- `GET /api/services/:sid`: devuelve un servicio por id
- `POST /api/services`: crea un servicio
- `PUT /api/services/:sid`: actualiza un servicio (no se puede modificar el id)
- `DELETE /api/services/:sid`: elimina un servicio

Ejemplo de body para crear un servicio:

```json
{
  "name": "Corte de pelo",
  "description": "Corte clásico",
  "duration": 30,
  "price": 5000,
  "category": "peluqueria",
  "available": true
}
```

### Bookings

- `POST /api/bookings`: crea una reserva
- `GET /api/bookings/:bid`: devuelve una reserva por id
- `POST /api/bookings/:bid/services/:sid`: agrega un servicio a la reserva (si ya está, suma quantity)

Ejemplo de body para crear una reserva:

```json
{
  "clientName": "Marcelo",
  "clientEmail": "marcelo@mail.com",
  "date": "2026-12-05",
  "time": "10:30"
}
```
