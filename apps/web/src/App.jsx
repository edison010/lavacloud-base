import { useState } from "react";
import PuntoDeVenta from "./modules/PuntoDeVenta.jsx";
import Clientes from "./modules/Clientes.jsx";
import Inventario from "./modules/Inventario.jsx";
import CierreCaja from "./modules/CierreCaja.jsx";
import Reportes from "./modules/Reportes.jsx";

const MODULOS = [
  { id: "pos", nombre: "Punto de venta", vista: PuntoDeVenta },
  { id: "clientes", nombre: "Clientes", vista: Clientes },
  { id: "inventario", nombre: "Inventario", vista: Inventario },
  { id: "caja", nombre: "Cierre de caja", vista: CierreCaja },
  { id: "reportes", nombre: "Reportes", vista: Reportes },
];

export default function App() {
  const [activo, setActivo] = useState("pos");
  const Vista = MODULOS.find((m) => m.id === activo).vista;
  return (
    <div className="app">
      <aside>
        <h1>LavaCloud</h1>
        <nav>
          {MODULOS.map((m) => (
            <button key={m.id} className={m.id === activo ? "activo" : ""} onClick={() => setActivo(m.id)}>
              {m.nombre}
            </button>
          ))}
        </nav>
      </aside>
      <main><Vista /></main>
    </div>
  );
}
