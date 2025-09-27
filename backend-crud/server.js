const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Poliza = require("./models/Poliza");

const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB Atlas"))
  .catch(err => console.error("❌ Error de conexión:", err));



// Crear una póliza
app.post("/polizas", async (req, res) => {
  try {
    const poliza = new Poliza(req.body);
    await poliza.save();
    res.status(201).send(poliza);
  } catch (err) {
    res.status(400).send({ error: err.message });
  }
});

// Obtener todas las pólizas
app.get("/polizas", async (req, res) => {
  const polizas = await Poliza.find();
  res.send(polizas);
});

// Obtener una póliza por ID
app.get("/polizas/:id", async (req, res) => {
  try {
    const poliza = await Poliza.findById(req.params.id);
    if (!poliza) return res.status(404).send({ error: "Póliza no encontrada" });
    res.send(poliza);
  } catch (err) {
    res.status(400).send({ error: "ID inválido" });
  }
});

// Actualizar una póliza por ID
app.put("/polizas/:id", async (req, res) => {
  try {
    const poliza = await Poliza.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!poliza) return res.status(404).send({ error: "Póliza no encontrada" });
    res.send(poliza);
  } catch (err) {
    res.status(400).send({ error: "Error al actualizar" });
  }
});

// Eliminar una póliza por ID
app.delete("/polizas/:id", async (req, res) => {
  try {
    const poliza = await Poliza.findByIdAndDelete(req.params.id);
    if (!poliza) return res.status(404).send({ error: "Póliza no encontrada" });
    res.send({ message: "Póliza eliminada" });
  } catch (err) {
    res.status(400).send({ error: "Error al eliminar" });
  }
});



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
