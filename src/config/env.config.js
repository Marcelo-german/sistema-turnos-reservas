// 1. Cargamos las variables del archivo .env en process.env
import "dotenv/config";

// 2. Convertimos el puerto de texto a número (si no hay, usamos 8080)
const PORT = Number(process.env.PORT ?? 8080);

// 3. Fail-Fast: si el puerto no es un número válido, cortamos el arranque
if (Number.isNaN(PORT)) {
  throw new Error("La variable PORT del archivo .env debe ser un número");
}

// 4. Exportamos la configuración para usarla en todo el proyecto
export const config = {
  PORT,
};
