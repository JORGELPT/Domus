// app.service.ts: aquí va la lógica; el controlador solo recibe y responde
import { Injectable } from '@nestjs/common';

@Injectable() // @Injectable: le dice a Nest que puede crear este servicio e inyectarlo donde se pida
export class AppService {
  estado(): string {
    return 'DOMUS API funcionando';
  }
}
