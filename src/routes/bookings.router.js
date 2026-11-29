// 1. Importamos Router de Express y el BookingManager
import { Router } from "express";
import BookingManager from "../managers/BookingManager.js";

// 2. Creamos el router y una instancia del manager
const router = Router();
const manager = new BookingManager();

// 3. POST /api/bookings → crea una reserva (services arranca vacío)
router.post("/", async (req, res) => {
  const newBooking = await manager.createBooking(req.body);
  res.status(201).json({ status: "success", payload: newBooking });
});

// 4. GET /api/bookings/:bid → devuelve una reserva por id
router.get("/:bid", async (req, res) => {
  const booking = await manager.getBookingById(req.params.bid);
  res.status(200).json({ status: "success", payload: booking });
});

// 5. POST /api/bookings/:bid/services/:sid → agrega un servicio a la reserva
router.post("/:bid/services/:sid", async (req, res) => {
  const { bid, sid } = req.params;
  const updated = await manager.addServiceToBooking(bid, sid);
  res.status(200).json({ status: "success", payload: updated });
});

// 6. Exportamos el router para usarlo en app.js
export default router;
