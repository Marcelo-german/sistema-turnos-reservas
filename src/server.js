// 1. Importamos la config primero (así se carga el .env antes que nada)
import { config } from "./config/env.config.js";

// 2. Importamos la app armada en app.js
import app from "./app.js";

// 3. Encendemos el servidor en el puerto de la configuración
app.listen(config.PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${config.PORT}`);
});
