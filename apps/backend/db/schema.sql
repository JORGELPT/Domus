-- schema.sql: crea la tabla de alojamientos y le pone los 4 de ejemplo
-- Se puede correr varias veces sin dañar nada (IF NOT EXISTS y ON CONFLICT)

-- Todas las tablas van dentro del esquema domusbd (no en public)
CREATE SCHEMA IF NOT EXISTS domusbd;

CREATE TABLE IF NOT EXISTS domusbd.alojamientos (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  destino TEXT NOT NULL,
  precio INTEGER NOT NULL CHECK (precio >= 1),
  eco_score DOUBLE PRECISION NOT NULL CHECK (eco_score BETWEEN 0 AND 5)
);

INSERT INTO domusbd.alojamientos (id, nombre, destino, precio, eco_score) VALUES
  (1, 'Cabaña Eco-Jarabacoa', 'Jarabacoa', 3500, 4.8),
  (2, 'Refugio del Río', 'Jarabacoa', 2800, 4.5),
  (3, 'Ecolodge Las Terrenas', 'Samaná', 4000, 4.6),
  (4, 'Casa de Montaña Valle Nuevo', 'Constanza', 3200, 4.9)
ON CONFLICT (id) DO NOTHING;

-- Como puse los id a mano, muevo el contador para que el próximo sea el 5 (o el que siga)
SELECT setval('domusbd.alojamientos_id_seq', (SELECT MAX(id) FROM domusbd.alojamientos));

-- Tabla de reservas: guarda lo que llena el formulario "Reserva tu estadía" de React
CREATE TABLE IF NOT EXISTS domusbd.reservas (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  cedula TEXT NOT NULL,
  telefono TEXT NOT NULL,
  fecha DATE NOT NULL, -- Fecha de llegada
  huespedes INTEGER NOT NULL CHECK (huespedes BETWEEN 1 AND 8),
  creada TIMESTAMPTZ NOT NULL DEFAULT now() -- Cuándo se hizo la reserva
);
