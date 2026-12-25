/** Almacén en memoria para desarrollo. En producción se reemplaza por PostgreSQL. */
export function crearAlmacen() {
  const filas = new Map();
  let siguiente = 1;
  return {
    listar: () => [...filas.values()],
    obtener: (id) => filas.get(Number(id)),
    crear: (datos) => {
      const fila = { id: siguiente++, creadoEn: new Date().toISOString(), ...datos };
      filas.set(fila.id, fila);
      return fila;
    },
    actualizar: (id, cambios) => {
      const fila = filas.get(Number(id));
      if (!fila) return undefined;
      Object.assign(fila, cambios);
      return fila;
    },
  };
}
