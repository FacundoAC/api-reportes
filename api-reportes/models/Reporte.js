import mongoose from "mongoose";

const ReporteSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String, required: true },
  fecha: { type: Date, default: Date.now },
  usuario: { type: String, required: true }
});

export default mongoose.model("Reporte", ReporteSchema);
