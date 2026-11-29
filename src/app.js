// 1. Importamos Express y los routers
import express from "express";
import servicesRouter from "./routes/services.router.js";
import bookingsRouter from "./routes/bookings.router.js";

// 2. Creamos la aplicación
const app = express();

// 3. Middleware para leer JSON en el body de las peticiones
app.use(express.json());

// 4. Conectamos los routers con su prefijo
app.use("/api/services", servicesRouter);
app.use("/api/bookings", bookingsRouter);

// 5. Si la ruta no existe, respondemos 404
app.use((req, res) => {
  res.status(404).json({ status: "error", error: "Ruta no encontrada" });
});

// 6. Manejador de errores: usa el status del error o 500 por defecto
app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    status: "error",
    error: status === 500 ? "Error interno del servidor" : err.message,
  });
});

// 7. Exportamos la app para que server.js la encienda
export default app;
