import { Router } from "express";

export const salud = Router();
salud.get("/", (_req, res) => res.json({ estado: "ok", servicio: "lavacloud-api" }));
