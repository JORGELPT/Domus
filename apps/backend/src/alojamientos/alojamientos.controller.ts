// alojamientos.controller.ts: recibe las peticiones HTTP y devuelve la respuesta en JSON
// El controlador no tiene lógica: le pasa todo al servicio
import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post } from '@nestjs/common';
import { AlojamientosService } from './alojamientos.service.js';
import { CreateAlojamientoDto } from './dto/create-alojamiento.dto.js';
import type { Alojamiento } from './alojamiento.interface.js';

@Controller('alojamientos') // Es la ruta base: todo lo de aquí empieza con /alojamientos
export class AlojamientosController {
  // Inyección de dependencias: Nest me pasa el servicio ya creado
  constructor(private readonly alojamientosService: AlojamientosService) {}

  // GET /alojamientos -> 200 OK con la lista completa
  @Get()
  findAll(): Promise<Alojamiento[]> {
    return this.alojamientosService.findAll();
  }

  // GET /alojamientos/2 -> 200 OK con un alojamiento, o 404 si no existe
  // ParseIntPipe convierte el "2" de la URL en el número 2; si mandan "abc" responde 400
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Alojamiento> {
    return this.alojamientosService.findOne(id);
  }

  // POST /alojamientos -> 201 Created con el alojamiento nuevo
  // @Body() toma el JSON que manda el cliente y lo revisa con las reglas del DTO
  @Post()
  @HttpCode(HttpStatus.CREATED) // 201 Created (lo dejo escrito para que se vea)
  create(@Body() createAlojamientoDto: CreateAlojamientoDto): Promise<Alojamiento> {
    return this.alojamientosService.create(createAlojamientoDto);
  }
}
