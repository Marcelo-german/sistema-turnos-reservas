// 1. Importamos fs, path, randomUUID y el ServiceManager
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import ServiceManager from "./ServiceManager.js";

// 2. Ruta al archivo JSON de reservas
const filePath = path.join(import.meta.dirname, "..", "data", "bookings.json");

// 3. Instancia del ServiceManager para validar que los servicios existan
const serviceManager = new ServiceManager();

// 4. Función auxiliar para crear errores con código de estado HTTP
const createError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

// 5. Chequeo simple: texto no vacío
const isText = (v) => typeof v === "string" && v.trim() !== "";

export default class BookingManager {
  // 6. Lee el archivo y devuelve el array de reservas
  async getBookings() {
    try {
      const data = await fs.readFile(filePath, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      if (error.code === "ENOENT") return [];
      throw error;
    }
  }

  // 7. Guarda el array completo de reservas en el archivo
  async saveBookings(bookings) {
    await fs.writeFile(filePath, JSON.stringify(bookings, null, 2), "utf-8");
  }

  // 8. Valida los datos de una reserva nueva
  validate(data) {
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
      throw createError("El body debe ser un objeto JSON", 400);
    }
    if (!isText(data.clientName)) {
      throw createError("clientName es obligatorio y debe ser texto", 400);
    }
    if (!isText(data.clientEmail) || !data.clientEmail.includes("@")) {
      throw createError(
        "clientEmail es obligatorio y debe ser un email válido",
        400,
      );
    }
    if (!isText(data.date) || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
      throw createError("date es obligatorio con formato AAAA-MM-DD", 400);
    }
    if (!isText(data.time) || !/^\d{2}:\d{2}$/.test(data.time)) {
      throw createError("time es obligatorio con formato HH:MM", 400);
    }
    if (data.status !== undefined && !isText(data.status)) {
      throw createError("status debe ser texto", 400);
    }
  }

  // 9. Crea una reserva nueva con id automático y services vacío
  async createBooking(data) {
    this.validate(data);
    const bookings = await this.getBookings();
    const newBooking = {
      id: randomUUID(),
      clientName: data.clientName,
      clientEmail: data.clientEmail,
      date: data.date,
      time: data.time,
      status: data.status ?? "pendiente",
      services: [],
    };
    bookings.push(newBooking);
    await this.saveBookings(bookings);
    return newBooking;
  }

  // 10. Busca una reserva por id; si no existe, error 404
  async getBookingById(id) {
    const bookings = await this.getBookings();
    const booking = bookings.find((b) => b.id === id);
    if (!booking) throw createError(`No existe una reserva con id ${id}`, 404);
    return booking;
  }

  // 11. Agrega un servicio a una reserva (si ya está, suma quantity)
  async addServiceToBooking(bookingId, serviceId) {
    // 11.1 Validamos que el servicio exista (si no, ServiceManager tira 404)
    await serviceManager.getServiceById(serviceId);

    // 11.2 Validamos que la reserva exista
    const bookings = await this.getBookings();
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking)
      throw createError(`No existe una reserva con id ${bookingId}`, 404);

    // 11.3 Si el servicio ya está, sumamos 1; si no, lo agregamos
    const item = booking.services.find((s) => s.service === serviceId);
    if (item) {
      item.quantity += 1;
    } else {
      booking.services.push({ service: serviceId, quantity: 1 });
    }

    // 11.4 Guardamos y devolvemos la reserva actualizada
    await this.saveBookings(bookings);
    return booking;
  }
}
