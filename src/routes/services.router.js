// 1. Importamos Router de Express y el ServiceManager
import { Router } from "express";
import ServiceManager from "../managers/ServiceManager.js";

// 2. Creamos el router y una instancia del manager
const router = Router();
const manager = new ServiceManager();

// 3. GET /api/services → devuelve todos los servicios
router.get("/", async (req, res) => {
  const services = await manager.getServices();
  res.status(200).json({ status: "success", payload: services });
});

// 4. GET /api/services/:sid → devuelve un servicio por id
router.get("/:sid", async (req, res) => {
  const service = await manager.getServiceById(req.params.sid);
  res.status(200).json({ status: "success", payload: service });
});

// 5. POST /api/services → crea un servicio (el id se genera solo)
router.post("/", async (req, res) => {
  const newService = await manager.addService(req.body);
  res.status(201).json({ status: "success", payload: newService });
});

// 6. PUT /api/services/:sid → actualiza un servicio (sin cambiar el id)
router.put("/:sid", async (req, res) => {
  const updated = await manager.updateService(req.params.sid, req.body);
  res.status(200).json({ status: "success", payload: updated });
});

// 7. DELETE /api/services/:sid → elimina un servicio
router.delete("/:sid", async (req, res) => {
  const deleted = await manager.deleteService(req.params.sid);
  res.status(200).json({ status: "success", payload: deleted });
});

// 8. Exportamos el router para usarlo en app.js
export default router;
