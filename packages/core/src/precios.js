/** Redondea a 2 decimales evitando errores de punto flotante. */
export function redondear(valor) {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

/**
 * Calcula los totales de una orden de lavandería.
 * @param {{items: {descripcion: string, cantidad: number, precioUnitario: number}[],
 *          descuento?: number, ivaPorcentaje?: number}} orden
 */
export function calcularOrden({ items, descuento = 0, ivaPorcentaje = 15 }) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("La orden necesita al menos un ítem");
  }
  for (const item of items) {
    if (!(item.cantidad > 0)) throw new Error(`Cantidad inválida en "${item.descripcion}"`);
    if (!(item.precioUnitario >= 0)) throw new Error(`Precio inválido en "${item.descripcion}"`);
  }
  const subtotal = redondear(items.reduce((s, i) => s + i.cantidad * i.precioUnitario, 0));
  if (descuento < 0 || descuento > subtotal) throw new Error("Descuento fuera de rango");
  const base = redondear(subtotal - descuento);
  const iva = redondear(base * (ivaPorcentaje / 100));
  return { subtotal, descuento: redondear(descuento), base, iva, total: redondear(base + iva) };
}
