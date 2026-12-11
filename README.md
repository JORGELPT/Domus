# DOMUS

Proyecto web de alojamientos ecológicos. Tiene la página en React y la API en NestJS, con la base de datos Postgres en Neon.

## Estructura

```text
Domus/
├── .github/          Integración continua, plantillas y responsables
├── apps/
│   ├── frontend/     React 19 + TypeScript + Vite
│   └── backend/      NestJS + Postgres (Neon)
├── docs/             Arquitectura, API y guías
├── CHANGELOG.md      Cambios de cada versión
└── CONTRIBUTING.md   Reglas de ramas, commits y pull requests
```

## Cómo se ejecuta

Se necesita Node 24 o superior.

API (puerto 3000):

```bash
cd apps/backend
npm install
npm run db:setup
npm run start:dev
```

Página (puerto 5173), en otra terminal:

```bash
cd apps/frontend
npm install
npm run dev
```

La API necesita el archivo `apps/backend/.env.local`. Cómo crearlo está en la [guía de instalación](docs/guias/instalacion.md).

## Documentación

- [Arquitectura](docs/arquitectura/README.md)
- [API](docs/api/README.md)
- [Instalación](docs/guias/instalacion.md)
- [Cómo contribuir](CONTRIBUTING.md)
