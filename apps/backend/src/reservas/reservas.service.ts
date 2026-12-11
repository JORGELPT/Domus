// reservas.service.ts: tiene el CRUD de las reservas contra la tabla "reservas" de Neon
// CRUD = Create (crear), Read (leer), Update (actualizar) y Delete (borrar)
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { CreateReservaDto } from './dto/create-reserva.dto.js';
import type { Reserva } from './reserva.interface.js';

// to_char deja la fecha como texto aaaa-mm-dd, así no cambia por la zona horaria
const COLUMNAS = `id, nombre, cedula, telefono, to_char(fecha, 'YYYY-MM-DD') AS fecha, huespedes`;

@Injectable()
export class ReservasService {
  constructor(private readonly db: DatabaseService) {}

  // READ: todas las reservas, la más nueva primero
  async findAll(): Promise<Reserva[]> {
    return this.db.consultar<Reserva>(`SELECT ${COLUMNAS} FROM domusbd.reservas ORDER BY id DESC`);
  }

  // READ: una sola; si no existe, 404
  async findOne(id: number): Promise<Reserva> {
    const filas = await this.db.consultar<Reserva>(`SELECT ${COLUMNAS} FROM domusbd.reservas WHERE id = $1`, [id]);
    if (filas.length === 0) {
      throw new NotFoundException(`No existe la reserva ${id}`);
    }
    return filas[0];
  }

  // CREATE: guarda una reserva nueva y la devuelve con su id
  async create(dto: CreateReservaDto): Promise<Reserva> {
    this.revisarFecha(dto.fecha);
    const filas = await this.db.consultar<Reserva>(
      `INSERT INTO domusbd.reservas (nombre, cedula, telefono, fecha, huespedes)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING ${COLUMNAS}`,
      [dto.nombre, dto.cedula, dto.telefono, dto.fecha, dto.huespedes],
    );
    return filas[0];
  }

  // UPDATE: cambia todos los datos de una reserva que ya existe
  async update(id: number, dto: CreateReservaDto): Promise<Reserva> {
    this.revisarFecha(dto.fecha);
    const filas = await this.db.consultar<Reserva>(
      `UPDATE domusbd.reservas
       SET nombre = $1, cedula = $2, telefono = $3, fecha = $4, huespedes = $5
       WHERE id = $6
       RETURNING ${COLUMNAS}`,
      [dto.nombre, dto.cedula, dto.telefono, dto.fecha, dto.huespedes, id],
    );
    if (filas.length === 0) {
      throw new NotFoundException(`No existe la reserva ${id}`);
    }
    return filas[0];
  }

  // DELETE: borra la reserva; si no existe, 404
  async remove(id: number): Promise<void> {
    const filas = await this.db.consultar(`DELETE FROM domusbd.reservas WHERE id = $1 RETURNING id`, [id]);
    if (filas.length === 0) {
      throw new NotFoundException(`No existe la reserva ${id}`);
    }
  }

  // Igual que en React: no se puede reservar para un día que ya pasó
  private revisarFecha(fecha: string): void {
    const ahora = new Date();
    const hoy = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    if (fecha < hoy) {
      throw new BadRequestException(['Elige una fecha de hoy en adelante']);
    }
  }
}
