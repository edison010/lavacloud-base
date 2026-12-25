# Arquitectura de LavaCloud

## Decisiones principales

1. **Monorepo con núcleo compartido.** Las reglas de precios e impuestos viven en `packages/core` y las usan tanto la web como la API, para que el total que ve el cajero sea el mismo que guarda el servidor.
2. **Multisucursal desde el esquema.** Cada sucursal tiene su caja y su inventario; los clientes pertenecen a la empresa y se comparten entre sucursales.
3. **Modo offline en el punto de venta.** La caja sigue registrando órdenes sin internet y las sincroniza al volver la conexión. En esta base solo se documenta el diseño.
4. **Servicios externos detrás de la API.** La facturación electrónica, la mensajería y el agente de IA se conectan desde la API, nunca desde el navegador, para que ninguna clave llegue al cliente.

## Flujo de una orden

```mermaid
sequenceDiagram
    participant C as Cajero
    participant W as App web
    participant A as API
    participant D as PostgreSQL
    C->>W: agrega prendas y servicios
    W->>W: calcula totales con @lavacloud/core
    W->>A: POST /api/v1/ordenes
    A->>A: recalcula y valida
    A->>D: guarda orden e ítems
    A-->>W: orden registrada
    W-->>C: ticket listo
```
