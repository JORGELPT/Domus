// alojamientos.service.ts: tiene la lógica de negocio (los datos y qué hacer con ellos)
// Ahora los datos se guardan en Postgres (Neon), así que no se pierden al apagar el servidor
import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { CreateAlojamientoDto } from './dto/create-alojamiento.dto.js';
import type { Alojamiento } from './alojamiento.interface.js';

// En la tabla la columna se llama eco_score; con "AS" la devuelvo como ecoScore para React
const COLUMNAS = 'id, nombre, destino, precio, eco_score AS "ecoScore"';

@Injectable() // @Injectable: Nest puede crear este servicio y dárselo al controlador
export class AlojamientosService {
  // Inyección de dependencias: Nest me pasa la conexión a la base de datos
  constructor(private readonly db: DatabaseService) {}

  // Devuelve todos los alojamientos, ordenados por id
  async findAll(): Promise<Alojamiento[]> {
    return this.db.consultar<Alojamiento>(`SELECT ${COLUMNAS} FROM domusbd.alojamientos ORDER BY id`);
  }

  // Busca uno por su id; si no existe, responde 404 Not Found
  async findOne(id: number): Promise<Alojamiento> {
    const filas = await this.db.consultar<Alojamiento>(
      `SELECT ${COLUMNAS} FROM domusbd.alojamientos WHERE id = $1`,
      [id],
    );
    if (filas.length === 0) {
      throw new NotFoundException(`No existe el alojamiento ${id}`);
    }
    return filas[0];
  }

  // Crea uno nuevo con los datos del DTO (ya validados); Postgres le pone el id solo
  async create(dto: CreateAlojamientoDto): Promise<Alojamiento> {
    const filas = await this.db.consultar<Alojamiento>(
      `INSERT INTO domusbd.alojamientos (nombre, destino, precio, eco_score)
       VALUES ($1, $2, $3, $4)
       RETURNING ${COLUMNAS}`,
      [dto.nombre, dto.destino, dto.precio, dto.ecoScore],
    );
    return filas[0];
  }
}
