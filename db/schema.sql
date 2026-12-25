-- Esquema base de LavaCloud (PostgreSQL 16). Multisucursal: todo cuelga de una empresa.
CREATE TABLE empresas (
  id          BIGSERIAL PRIMARY KEY,
  nombre      TEXT NOT NULL,
  creado_en   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE sucursales (
  id          BIGSERIAL PRIMARY KEY,
  empresa_id  BIGINT NOT NULL REFERENCES empresas(id),
  nombre      TEXT NOT NULL,
  activa      BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE clientes (
  id              BIGSERIAL PRIMARY KEY,
  empresa_id      BIGINT NOT NULL REFERENCES empresas(id),
  nombre          TEXT NOT NULL,
  identificacion  VARCHAR(13),
  telefono        VARCHAR(20),
  UNIQUE (empresa_id, identificacion)
);

CREATE TYPE estado_orden AS ENUM ('recibida', 'en_proceso', 'lista', 'entregada');

CREATE TABLE ordenes (
  id           BIGSERIAL PRIMARY KEY,
  sucursal_id  BIGINT NOT NULL REFERENCES sucursales(id),
  cliente_id   BIGINT REFERENCES clientes(id),
  estado       estado_orden NOT NULL DEFAULT 'recibida',
  subtotal     NUMERIC(10,2) NOT NULL,
  descuento    NUMERIC(10,2) NOT NULL DEFAULT 0,
  iva          NUMERIC(10,2) NOT NULL,
  total        NUMERIC(10,2) NOT NULL,
  creado_en    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE orden_items (
  id               BIGSERIAL PRIMARY KEY,
  orden_id         BIGINT NOT NULL REFERENCES ordenes(id) ON DELETE CASCADE,
  descripcion      TEXT NOT NULL,
  cantidad         NUMERIC(10,2) NOT NULL CHECK (cantidad > 0),
  precio_unitario  NUMERIC(10,2) NOT NULL CHECK (precio_unitario >= 0)
);

CREATE TABLE insumos (
  id           BIGSERIAL PRIMARY KEY,
  sucursal_id  BIGINT NOT NULL REFERENCES sucursales(id),
  nombre       TEXT NOT NULL,
  stock        NUMERIC(10,2) NOT NULL DEFAULT 0,
  minimo       NUMERIC(10,2) NOT NULL DEFAULT 0
);

CREATE TABLE cierres_caja (
  id               BIGSERIAL PRIMARY KEY,
  sucursal_id      BIGINT NOT NULL REFERENCES sucursales(id),
  fecha            DATE NOT NULL,
  efectivo         NUMERIC(10,2) NOT NULL DEFAULT 0,
  transferencias   NUMERIC(10,2) NOT NULL DEFAULT 0,
  tarjeta          NUMERIC(10,2) NOT NULL DEFAULT 0,
  diferencia       NUMERIC(10,2) NOT NULL DEFAULT 0,
  UNIQUE (sucursal_id, fecha)
);

CREATE INDEX ordenes_estado_idx ON ordenes (sucursal_id, estado);
