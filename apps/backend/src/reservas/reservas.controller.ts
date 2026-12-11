// reservas.controller.ts: recibe las peticiones del CRUD de reservas y se las pasa al servicio
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { ReservasService } from './reservas.service.js';
import { CreateReservaDto } from './dto/create-reserva.dto.js';
import type { Reserva } from './reserva.interface.js';

@Controller('reservas') // Todo empieza con /reservas
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  // GET /reservas -> 200 con la lista
  @Get()
  findAll(): Promise<Reserva[]> {
    return this.reservasService.findAll();
  }

  // GET /reservas/3 -> 200 con una, o 404
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Reserva> {
    return this.reservasService.findOne(id);
  }

  // POST /reservas -> 201 con la reserva nueva
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateReservaDto): Promise<Reserva> {
    return this.reservasService.create(dto);
  }

  // PUT /reservas/3 -> 200 con la reserva cambiada
  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateReservaDto): Promise<Reserva> {
    return this.reservasService.update(id, dto);
  }

  // DELETE /reservas/3 -> 204 No Content (se borró y no hay nada que devolver)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.reservasService.remove(id);
  }
}
