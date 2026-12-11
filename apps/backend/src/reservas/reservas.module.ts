// reservas.module.ts: agrupa todo lo de reservas
import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { ReservasController } from './reservas.controller.js';
import { ReservasService } from './reservas.service.js';

@Module({
  imports: [DatabaseModule], // Para poder usar la base de datos
  controllers: [ReservasController],
  providers: [ReservasService],
})
export class ReservasModule {}
