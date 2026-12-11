# Arquitectura

```text
React (5173)  ──HTTP/JSON──>  NestJS (3000)  ──SQL──>  Postgres en Neon
```

- **Frontend** (`apps/frontend/src`): `components/` tiene un archivo por componente y `types/` las interfaces.
- **Backend** (`apps/backend/src`): un módulo por tema (`alojamientos`, `reservas`) con controlador, servicio y DTO. `database/` tiene la conexión a Neon.
- **Base de datos:** las tablas `alojamientos` y `reservas`, dentro del esquema `domusbd`, están en `apps/backend/db/schema.sql`.
