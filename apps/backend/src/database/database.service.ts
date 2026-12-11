// database.service.ts: es el que habla con la base de datos Postgres de Neon
// Uso "pg" (node-postgres) porque NestJS es un servidor que se queda corriendo,
// así que el mismo grupo de conexiones (Pool) se reutiliza en cada petición
import { Injectable, OnModuleDestroy } from '@nestjs/common';
import pg from 'pg';
import type { QueryResultRow } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  // DATABASE_URL es la conexión "pooled" de Neon, la que se usa para el tráfico normal de la app
  private readonly pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
  });

  constructor() {
    if (!process.env.DATABASE_URL) {
      throw new Error('Falta DATABASE_URL. Ejecuta "neon env pull" para crear el .env.local');
    }
  }

  // Ejecuta una consulta SQL y devuelve las filas
  // Los valores van aparte ($1, $2...) para que nadie pueda meter SQL dentro de los datos
  async consultar<T extends QueryResultRow>(sql: string, valores: unknown[] = []): Promise<T[]> {
    const resultado = await this.pool.query<T>(sql, valores);
    return resultado.rows;
  }

  // Cuando el servidor se apaga, cierro las conexiones
  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}
