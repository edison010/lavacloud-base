import { test } from "node:test";
import assert from "node:assert/strict";
import { calcularOrden, validarCedula, validarRuc } from "../src/index.js";

test("calcula subtotal, IVA y total", () => {
  const r = calcularOrden({
    items: [
      { descripcion: "Lavado por kilo", cantidad: 5, precioUnitario: 1.25 },
      { descripcion: "Edredón", cantidad: 1, precioUnitario: 8 },
    ],
  });
  assert.deepEqual(r, { subtotal: 14.25, descuento: 0, base: 14.25, iva: 2.14, total: 16.39 });
});

test("aplica descuento antes del IVA", () => {
  const r = calcularOrden({ items: [{ descripcion: "Terno", cantidad: 1, precioUnitario: 10 }], descuento: 2 });
  assert.equal(r.base, 8);
  assert.equal(r.total, 9.2);
});

test("rechaza órdenes vacías y descuentos inválidos", () => {
  assert.throws(() => calcularOrden({ items: [] }));
  assert.throws(() => calcularOrden({ items: [{ descripcion: "x", cantidad: 1, precioUnitario: 1 }], descuento: 5 }));
});

test("valida cédulas y RUC con dígito verificador", () => {
  assert.equal(validarCedula("1710034065"), true);
  assert.equal(validarCedula("1710034066"), false);
  assert.equal(validarCedula("123"), false);
  assert.equal(validarRuc("1710034065001"), true);
});
