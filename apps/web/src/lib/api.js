const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export async function api(ruta, opciones = {}) {
  const r = await fetch(`${BASE}${ruta}`, {
    headers: { "content-type": "application/json" },
    ...opciones,
    body: opciones.body ? JSON.stringify(opciones.body) : undefined,
  });
  const datos = await r.json();
  if (!r.ok) throw new Error(datos.error ?? "Error de la API");
  return datos;
}
