<p align="center">
  <img src="./docs/banner.svg" width="100%" alt="LavaCloud base: gestión de lavanderías en la nube" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-22-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker" />
  <a href="https://lavacloud.company"><img src="https://img.shields.io/badge/Producto-lavacloud.company-0EA5E9?style=flat-square" alt="lavacloud.company" /></a>
</p>

# LavaCloud · base pública

**LavaCloud** es una plataforma SaaS para administrar lavanderías en Ecuador: punto de venta, clientes, inventario, cierre de caja y facturación electrónica, con varias sucursales y modo sin conexión.

Este repositorio es **la base pública** del proyecto: la arquitectura, la estructura de carpetas y un núcleo que corre en local. La versión en producción, con sus integraciones, claves y datos de clientes, es privada.

> Producto en vivo: **[lavacloud.company](https://lavacloud.company)**

## Arquitectura

```mermaid
flowchart LR
    subgraph Sucursal
        POS[App web · React + Vite<br/>punto de venta]
        Cache[(Caché local<br/>modo offline)]
        POS <--> Cache
    end
    POS -- HTTPS / JSON --> API[API · Node.js + Express]
    API --> DB[(PostgreSQL<br/>multisucursal)]
    API -. comprobantes .-> SRI[Motor de facturación SRI]
    API -. avisos .-> WA[Mensajería al cliente]
    API -. consultas .-> IA[Agente de IA]
```

| Capa | Qué hace | En esta base |
| :--- | :--- | :--- |
| `apps/web` | Punto de venta, clientes, inventario, cierre de caja y reportes | Pantallas base con navegación por módulos |
| `apps/api` | API REST que valida y guarda las operaciones | Rutas de salud, clientes y órdenes en memoria |
| `packages/core` | Reglas de negocio compartidas (precios, IVA, totales) | Cálculo de órdenes con pruebas |
| `db` | Esquema relacional multisucursal | Tablas y llaves principales |

Las piezas punteadas (facturación SRI, mensajería e IA) existen en la versión privada. La facturación tiene su propia base pública en [facturacion-sri-base](https://github.com/edison010/facturacion-sri-base).

## Módulos

| Módulo | Para quién | Qué resuelve |
| :--- | :--- | :--- |
| 🧾 Punto de venta | Cajero | Registrar prendas o kilos, calcular el total y emitir el ticket |
| 👥 Clientes | Cajero | Buscar por cédula o RUC, validar la identificación y ver el historial |
| 📦 Inventario | Administrador | Controlar detergentes e insumos con alertas de stock bajo |
| 💵 Cierre de caja | Administrador | Cuadrar efectivo, transferencias y tarjeta al final del día |
| 📊 Reportes | Dueño | Ventas por sucursal, órdenes por entregar y cuentas por cobrar |
| 🏢 Multisucursal | Dueño | Una sola cuenta para varias sucursales, cada una con su caja |

## Estructura

```
lavacloud-base/
├─ apps/
│  ├─ web/            # React + Vite: punto de venta y paneles
│  └─ api/            # Node.js + Express: API REST
├─ packages/
│  └─ core/           # reglas de negocio compartidas (precios, IVA)
├─ db/
│  └─ schema.sql      # esquema PostgreSQL multisucursal
├─ docs/              # arquitectura y decisiones
├─ docker-compose.yml
└─ .env.example       # variables necesarias, sin valores reales
```

## Cómo correrlo

Necesitas **Node.js 22** y, si quieres la base de datos, **Docker**.

```bash
git clone https://github.com/edison010/lavacloud-base.git
cd lavacloud-base
cp .env.example .env
npm install
npm run dev        # API en :4000 y web en :5173
npm test           # pruebas del núcleo y de la API
```

Con Docker:

```bash
docker compose up --build
```

## Hoja de ruta de esta base

- [x] Estructura monorepo con web, API y núcleo compartido
- [x] Cálculo de órdenes con IVA y descuentos, con pruebas
- [x] Validación de cédula y RUC ecuatorianos
- [ ] Persistencia en PostgreSQL desde la API
- [ ] Autenticación por roles (cajero, administrador, dueño)
- [ ] Modo offline con sincronización

## Seguridad

Este repositorio no tiene claves, tokens, certificados ni datos de clientes. Toda configuración sensible va en variables de entorno; `.env.example` solo lista los nombres.

---

<sub>Proyecto independiente · Quito, Ecuador · Hecho por <a href="https://github.com/edison010">@edison010</a></sub>
