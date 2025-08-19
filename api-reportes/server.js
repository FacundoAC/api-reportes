import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import reportesRoutes from "./routes/reportes.js";

dotenv.config();

const app = express();
app.use(express.json());

// Conexión DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB conectado"))
  .catch(err => console.error(err));

// Rutas
app.use("/api/reportes", reportesRoutes);

// Puerto
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
