// app.controller.ts: responde cuando entro a http://localhost:3000/
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller() // @Controller sin nombre: atiende la ruta raíz "/"
export class AppController {
  // Inyección de dependencias: no hago new AppService(), lo pido en el constructor y Nest me lo pasa ya creado
  // private readonly: es una propiedad privada que no cambia
  constructor(private readonly appService: AppService) {}

  @Get() // @Get: responde a las peticiones GET
  estado(): string {
    return this.appService.estado(); // El controlador no tiene lógica: le pide la respuesta al servicio
  }
}
