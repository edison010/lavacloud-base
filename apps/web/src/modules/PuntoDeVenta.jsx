import { useMemo, useState } from "react";
import { calcularOrden } from "@lavacloud/core";
import { api } from "../lib/api.js";

const SERVICIOS = [
  { descripcion: "Lavado por kilo", precioUnitario: 1.25 },
  { descripcion: "Edredón", precioUnitario: 8 },
  { descripcion: "Planchado por prenda", precioUnitario: 0.75 },
];

export default function PuntoDeVenta() {
  const [items, setItems] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const totales = useMemo(() => (items.length ? calcularOrden({ items }) : null), [items]);

  const agregar = (s) => setItems((xs) => [...xs, { ...s, cantidad: 1 }]);
  const registrar = async () => {
    try {
      const orden = await api("/api/v1/ordenes", { method: "POST", body: { sucursalId: 1, items } });
      setMensaje(`Orden #${orden.id} registrada por $${orden.total.toFixed(2)}`);
      setItems([]);
    } catch (e) {
      setMensaje(e.message);
    }
  };

  return (
    <section>
      <h2>Punto de venta</h2>
      <div className="servicios">
        {SERVICIOS.map((s) => (
          <button key={s.descripcion} onClick={() => agregar(s)}>{s.descripcion} · ${s.precioUnitario.toFixed(2)}</button>
        ))}
      </div>
      <ul>{items.map((i, n) => <li key={n}>{i.descripcion} × {i.cantidad}</li>)}</ul>
      {totales && (
        <p className="totales">Subtotal ${totales.subtotal.toFixed(2)} · IVA ${totales.iva.toFixed(2)} · <b>Total ${totales.total.toFixed(2)}</b></p>
      )}
      <button disabled={!items.length} onClick={registrar}>Registrar orden</button>
      {mensaje && <p>{mensaje}</p>}
    </section>
  );
}
