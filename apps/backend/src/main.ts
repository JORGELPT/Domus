// main.ts: es el punto de inicio de la aplicación, lo primero que corre
import { existsSync } from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // .env.local tiene la dirección de la base de datos de Neon (lo crea "neon env pull")
  // Lo cargo antes de crear la app para que DATABASE_URL ya exista
  if (existsSync('.env.local')) process.loadEnvFile('.env.local');

  // NestFactory.create crea la aplicación a partir del módulo raíz (AppModule)
  const app = await NestFactory.create(AppModule);

  // CORS: React corre en el puerto 5173 y NestJS en el 3000
  // Como son puertos diferentes, el navegador los ve como orígenes diferentes y bloquea la respuesta
  // enableCors le dice al navegador que sí deje pasar las peticiones que vienen de React
  app.enableCors({
    // Son los orígenes que dejo entrar: 5173 es el puerto de Vite,
    // y 5174 es el que usa Vite solo cuando el 5173 ya está ocupado
    origin: ['http://localhost:5173', 'http://localhost:5174'],
  });

  // ValidationPipe: revisa cada @Body() con las reglas del DTO antes de que llegue al controlador
  // Si algo no cumple, responde 400 Bad Request con los mensajes de error
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Solo acepta los campos que están en el DTO
      forbidNonWhitelisted: true, // Si mandan campos de más, responde 400
      transform: true, // Convierte el JSON en un objeto de la clase del DTO
    }),
  );

  // listen inicia el servidor en http://localhost:3000
  // Si PORT trae otro número (por ejemplo cuando el 3000 está ocupado), uso ese
  const puerto = Number(process.env.PORT ?? 3000);
  await app.listen(puerto);
  console.log(`NestJS server running on port ${puerto}`);
}

await bootstrap();
