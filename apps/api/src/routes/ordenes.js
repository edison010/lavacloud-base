import { Router } from "express";
import { calcularOrden } from "@lavacloud/core";
import { crearAlmacen } from "../lib/memoria.js";

const ESTADOS = ["recibida", "en_proceso", "lista", "entregada"];
const almacen = crearAlmacen();
export const ordenes = Router();

ordenes.get("/", (req, res) => {
  const { estado } = req.query;
  const lista = almacen.listar();
  res.json(estado ? lista.filter((o) => o.estado === estado) : lista);
});

ordenes.post("/", (req, res) => {
  const { sucursalId, clienteId, items, descuento } = req.body ?? {};
  if (!sucursalId) return res.status(422).json({ error: "Falta la sucursal" });
  const totales = calcularOrden({ items, descuento, ivaPorcentaje: Number(process.env.IVA_PORCENTAJE ?? 15) });
  res.status(201).json(almacen.crear({ sucursalId, clienteId, items, ...totales, estado: "recibida" }));
});

ordenes.patch("/:id/estado", (req, res) => {
  const { estado } = req.body ?? {};
  if (!ESTADOS.includes(estado)) return res.status(422).json({ error: `Estado debe ser uno de: ${ESTADOS.join(", ")}` });
  const orden = almacen.actualizar(req.params.id, { estado });
  if (!orden) return res.status(404).json({ error: "Orden no encontrada" });
  res.json(orden);
});
