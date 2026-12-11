// app.module.ts: es el módulo raíz, la caja grande que junta todos los demás módulos
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AlojamientosModule } from './alojamientos/alojamientos.module.js';
import { ReservasModule } from './reservas/reservas.module.js';

// @Module es un decorador: una etiqueta que le dice a Nest que esta clase es un módulo
@Module({
  imports: [AlojamientosModule, ReservasModule], // Aquí van los otros módulos que uso
  controllers: [AppController], // Los que reciben las peticiones
  providers: [AppService], // Los servicios que Nest puede inyectar
})
export class AppModule {}
