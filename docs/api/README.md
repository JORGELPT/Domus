# API

Base: `http://localhost:3000`

| Método | Ruta | Respuesta |
|---|---|---|
| GET | `/alojamientos` | 200 con la lista |
| GET | `/alojamientos/:id` | 200, o 404 |
| POST | `/alojamientos` | 201, o 400 |
| GET | `/reservas` | 200 con la lista |
| GET | `/reservas/:id` | 200, o 404 |
| POST | `/reservas` | 201, o 400 |
| PUT | `/reservas/:id` | 200, 400 o 404 |
| DELETE | `/reservas/:id` | 204, o 404 |

## Reglas de los datos

- **Alojamiento:** `nombre` (3 a 60 letras), `destino`, `precio` (entero mayor que 0), `ecoScore` (0 a 5).
- **Reserva:** `nombre` (3 a 80 letras), `cedula` (`000-0000000-0`), `telefono` (809, 829 u 849), `fecha` (`aaaa-mm-dd`, de hoy en adelante), `huespedes` (1 a 8).

Un campo que no está en el DTO también responde 400. La API todavía no tiene inicio de sesión, así que es solo para uso local.
