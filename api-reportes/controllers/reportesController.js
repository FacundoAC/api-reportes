import Reporte from "../models/Reporte.js";

// Obtener todos los reportes
export const obtenerReportes = async (req, res) => {
  try {
    const reportes = await Reporte.find();
    res.json(reportes);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener reportes" });
  }
};

// Crear un reporte
export const crearReporte = async (req, res) => {
  try {
    const nuevoReporte = new Reporte(req.body);
    await nuevoReporte.save();
    res.json(nuevoReporte);
  } catch (error) {
    res.status(500).json({ msg: "Error al crear reporte" });
  }
};
