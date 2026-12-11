// database.module.ts: agrupa la conexión a la base de datos
import { Module } from '@nestjs/common';
import { DatabaseService } from './database.service.js';

@Module({
  providers: [DatabaseService], // providers: Nest crea el servicio
  exports: [DatabaseService], // exports: lo dejo usar en otros módulos (como alojamientos)
})
export class DatabaseModule {}
