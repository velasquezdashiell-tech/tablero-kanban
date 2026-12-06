-- Migración 002: Esquema de base de datos para Bodega Al Día (H10.2)

DROP TABLE IF EXISTS tasks;

CREATE TABLE IF NOT EXISTS productos (
  id SERIAL PRIMARY KEY,
  codigo VARCHAR(40) NOT NULL UNIQUE,
  nombre VARCHAR(120) NOT NULL,
  categoria VARCHAR(60) NOT NULL,
  precio_venta NUMERIC(12, 2) NOT NULL CHECK (precio_venta > 0),
  stock_minimo INTEGER NOT NULL DEFAULT 0 CHECK (stock_minimo >= 0),
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS lotes_inventario (
  id SERIAL PRIMARY KEY,
  producto_id INTEGER NOT NULL REFERENCES productos(id) ON DELETE CASCADE,
  codigo_lote VARCHAR(50) NOT NULL,
  cantidad INTEGER NOT NULL CHECK (cantidad >= 0),
  fecha_vencimiento DATE NOT NULL,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_lote_por_producto UNIQUE (producto_id, codigo_lote)
);

CREATE TABLE IF NOT EXISTS clientes (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  telefono VARCHAR(30) NOT NULL UNIQUE,
  limite_credito NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (limite_credito >= 0),
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fiados (
  id SERIAL PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES clientes(id) ON DELETE RESTRICT,
  fecha_apertura DATE NOT NULL DEFAULT CURRENT_DATE,
  fecha_limite DATE NOT NULL,
  estado VARCHAR(20) NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'parcial', 'pagado', 'vencido')),
  monto_total NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (monto_total >= 0),
  CONSTRAINT chk_fecha_limite_fiado CHECK (fecha_limite >= fecha_apertura)
);

-- Tabla intermedia para relación muchos a muchos entre fiados y productos
CREATE TABLE IF NOT EXISTS detalle_fiado (
  id SERIAL PRIMARY KEY,
  fiado_id INTEGER NOT NULL REFERENCES fiados(id) ON DELETE CASCADE,
  producto_id INTEGER NOT NULL REFERENCES productos(id) ON DELETE RESTRICT,
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario NUMERIC(12, 2) NOT NULL CHECK (precio_unitario > 0),
  CONSTRAINT uq_detalle_fiado_producto UNIQUE (fiado_id, producto_id)
);

CREATE TABLE IF NOT EXISTS alertas_precios (
  id SERIAL PRIMARY KEY,
  producto_id INTEGER NOT NULL REFERENCES productos(id) ON DELETE CASCADE,
  precio_anterior NUMERIC(12, 2) NOT NULL CHECK (precio_anterior > 0),
  precio_nuevo NUMERIC(12, 2) NOT NULL CHECK (precio_nuevo > 0),
  motivo VARCHAR(160) NOT NULL,
  resuelta BOOLEAN NOT NULL DEFAULT FALSE,
  creada_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lotes_vencimiento ON lotes_inventario(fecha_vencimiento);
CREATE INDEX IF NOT EXISTS idx_fiados_cliente_estado ON fiados(cliente_id, estado);
CREATE INDEX IF NOT EXISTS idx_alertas_resuelta ON alertas_precios(resuelta);