import express from "express";
import { obtenerReportes, crearReporte } from "../controllers/reportesController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.get("/", authMiddleware, obtenerReportes);
router.post("/", authMiddleware, crearReporte);

export default router;
