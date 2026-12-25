import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { crearApp } from "../src/app.js";

let servidor, base;
before(() => new Promise((ok) => {
  servidor = crearApp().listen(0, () => { base = `http://localhost:${servidor.address().port}`; ok(); });
}));
after(() => servidor.close());

const post = (ruta, cuerpo) => fetch(base + ruta, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(cuerpo) });

test("responde el estado de salud", async () => {
  const r = await fetch(`${base}/salud`);
  assert.equal((await r.json()).estado, "ok");
});

test("crea una orden con totales calculados", async () => {
  const r = await post("/api/v1/ordenes", { sucursalId: 1, items: [{ descripcion: "Lavado por kilo", cantidad: 4, precioUnitario: 1.25 }] });
  assert.equal(r.status, 201);
  const orden = await r.json();
  assert.equal(orden.total, 5.75);
  assert.equal(orden.estado, "recibida");
});

test("rechaza un cliente con cédula inválida", async () => {
  const r = await post("/api/v1/clientes", { nombre: "Ana", identificacion: "1234567890" });
  assert.equal(r.status, 422);
});
