# Instalación

1. Instala Node 24 o superior, Git y la CLI de Neon (`npm i -g neon`).
2. Clona el repositorio.
3. En `apps/backend`, conecta tu proyecto de Neon y baja las claves:

```bash
neon link
neon env pull
```

4. Crea las tablas y arranca la API:

```bash
npm install
npm run db:setup
npm run start:dev
```

5. En otra terminal, arranca la página:

```bash
cd apps/frontend
npm install
npm run dev
```
