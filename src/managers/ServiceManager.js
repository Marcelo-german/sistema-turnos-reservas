// 1. Importamos lo necesario: fs para archivos, path para rutas y randomUUID para ids
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

// 2. Ruta al archivo JSON (import.meta.dirname es la carpeta de este archivo)
const filePath = path.join(import.meta.dirname, "..", "data", "services.json");

// 3. Función auxiliar para crear errores con código de estado HTTP
const createError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

// 4. Reglas de validación: cada campo con su tipo y su chequeo
const rules = {
  name: (v) => typeof v === "string" && v.trim() !== "",
  description: (v) => typeof v === "string" && v.trim() !== "",
  duration: (v) => typeof v === "number" && v > 0,
  price: (v) => typeof v === "number" && v >= 0,
  category: (v) => typeof v === "string" && v.trim() !== "",
  available: (v) => typeof v === "boolean",
};

// 5. Mensajes de error para cada campo
const messages = {
  name: "name es obligatorio y debe ser texto",
  description: "description es obligatorio y debe ser texto",
  duration: "duration es obligatorio y debe ser un número mayor a 0",
  price: "price es obligatorio y debe ser un número mayor o igual a 0",
  category: "category es obligatorio y debe ser texto",
  available: "available es obligatorio y debe ser true o false",
};

export default class ServiceManager {
  // 6. Lee el archivo y devuelve el array de servicios
  async getServices() {
    try {
      const data = await fs.readFile(filePath, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      // 6.1 Si el archivo no existe todavía, devolvemos una lista vacía
      if (error.code === "ENOENT") return [];
      throw error;
    }
  }

  // 7. Guarda el array completo en el archivo (con formato lindo de 2 espacios)
  async saveServices(services) {
    await fs.writeFile(filePath, JSON.stringify(services, null, 2), "utf-8");
  }

  // 8. Valida los datos; con partial = true solo revisa los campos que vinieron
  validate(data, partial = false) {
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
      throw createError("El body debe ser un objeto JSON", 400);
    }
    for (const field of Object.keys(rules)) {
      const present = data[field] !== undefined;
      if (!present && partial) continue;
      if (!rules[field](data[field])) {
        throw createError(messages[field], 400);
      }
    }
  }

  // 9. Busca un servicio por id; si no existe, error 404
  async getServiceById(id) {
    const services = await this.getServices();
    const service = services.find((s) => s.id === id);
    if (!service) throw createError(`No existe un servicio con id ${id}`, 404);
    return service;
  }

  // 10. Crea un servicio nuevo con id automático
  async addService(data) {
    this.validate(data);
    const services = await this.getServices();
    const newService = {
      id: randomUUID(),
      name: data.name,
      description: data.description,
      duration: data.duration,
      price: data.price,
      category: data.category,
      available: data.available,
    };
    services.push(newService);
    await this.saveServices(services);
    return newService;
  }

  // 11. Actualiza un servicio sin permitir cambiar el id
  async updateService(id, data) {
    const { id: _ignorado, ...cambios } = data ?? {};
    this.validate(cambios, true);
    const services = await this.getServices();
    const index = services.findIndex((s) => s.id === id);
    if (index === -1)
      throw createError(`No existe un servicio con id ${id}`, 404);
    // 11.1 Solo copiamos los campos permitidos
    for (const field of Object.keys(rules)) {
      if (cambios[field] !== undefined) services[index][field] = cambios[field];
    }
    await this.saveServices(services);
    return services[index];
  }

  // 12. Elimina un servicio por id
  async deleteService(id) {
    const services = await this.getServices();
    const index = services.findIndex((s) => s.id === id);
    if (index === -1)
      throw createError(`No existe un servicio con id ${id}`, 404);
    const [deleted] = services.splice(index, 1);
    await this.saveServices(services);
    return deleted;
  }
}
