// crear-tabla.mjs: corre db/schema.sql en Neon para crear las tablas (se usa con: npm run db:setup)
// Para crear tablas uso DATABASE_URL_UNPOOLED, la conexión directa (sin pooler)
import { existsSync, readFileSync } from 'node:fs';
import pg from 'pg';

if (existsSync('.env.local')) process.loadEnvFile('.env.local');

const url = process.env.DATABASE_URL_UNPOOLED;
if (!url) {
  console.error('Falta DATABASE_URL_UNPOOLED. Ejecuta "neon env pull".');
  process.exit(1);
}

const cliente = new pg.Client({ connectionString: url });
await cliente.connect();
await cliente.query(readFileSync('db/schema.sql', 'utf8'));
const { rows } = await cliente.query('SELECT COUNT(*)::int AS total FROM domusbd.alojamientos');
console.log(`Tablas listas: ${rows[0].total} alojamientos en la base de datos`);
await cliente.end();
