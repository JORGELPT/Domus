// alojamientos.module.ts: es el módulo que agrupa todo lo de alojamientos
import { Module } from '@nestjs/common';
import { AlojamientosController } from './alojamientos.controller.js';
import { AlojamientosService } from './alojamientos.service.js';
import { DatabaseModule } from '../database/database.module.js';

@Module({
  imports: [DatabaseModule], // imports: traigo el módulo de la base de datos para usar su servicio
  controllers: [AlojamientosController], // controllers: registro el controlador
  providers: [AlojamientosService], // providers: registro el servicio para que Nest lo pueda inyectar
})
export class AlojamientosModule {}
