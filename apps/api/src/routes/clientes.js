import { Router } from "express";
import { validarCedula, validarRuc } from "@lavacloud/core";
import { crearAlmacen } from "../lib/memoria.js";

const almacen = crearAlmacen();
export const clientes = Router();

clientes.get("/", (_req, res) => res.json(almacen.listar()));

clientes.post("/", (req, res) => {
  const { nombre, identificacion, telefono } = req.body ?? {};
  if (!nombre) return res.status(422).json({ error: "El nombre es obligatorio" });
  if (identificacion && !validarCedula(identificacion) && !validarRuc(identificacion)) {
    return res.status(422).json({ error: "Cédula o RUC inválido" });
  }
  res.status(201).json(almacen.crear({ nombre, identificacion, telefono }));
});
