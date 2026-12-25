import express from "express";
import cors from "cors";
import { salud } from "./routes/salud.js";
import { clientes } from "./routes/clientes.js";
import { ordenes } from "./routes/ordenes.js";

export function crearApp() {
  const app = express();
  app.use(cors({ origin: process.env.CORS_ORIGIN ?? "http://localhost:5173" }));
  app.use(express.json({ limit: "100kb" }));

  app.use("/salud", salud);
  app.use("/api/v1/clientes", clientes);
  app.use("/api/v1/ordenes", ordenes);

  app.use((err, _req, res, _next) => {
    res.status(err.status ?? 400).json({ error: err.message });
  });
  return app;
}
