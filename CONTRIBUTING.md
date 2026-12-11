# Cómo contribuir

Este proyecto usa un Git Flow simplificado, Conventional Commits y versionado semántico.

## Ramas

| Rama | Para qué | Sale de | Se une a |
|---|---|---|---|
| `main` | Código estable | | |
| `develop` | Integración del desarrollo | `main` | `main` por una `release/*` |
| `feature/*` | Funcionalidades nuevas | `develop` | `develop` |
| `bugfix/*` | Errores en desarrollo | `develop` | `develop` |
| `refactor/*` | Mejoras del código | `develop` | `develop` |
| `docs/*` | Documentación | `develop` | `develop` |
| `release/*` | Preparar una versión | `develop` | `main` y `develop` |
| `hotfix/*` | Errores urgentes | `main` | `main` y `develop` |

Nombre: `tipo/DOM-número-descripcion-corta`, por ejemplo `feature/DOM-104-pagos`.

## Commits

Formato `tipo(alcance): descripción`, en español.

Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `build`, `ci`, `revert`.

```text
feat(reservas): agregar el CRUD de reservas
fix(formulario): no permitir fechas pasadas
```

## Pull requests

1. Crea tu rama desde `develop`.
2. Haz commits pequeños.
3. Abre un pull request hacia `develop`.
4. Espera que pase la integración continua y la revisión.
5. Borra la rama después de unirla.

No se hace push directo a `main` ni a `develop`, y nunca se suben claves ni archivos `.env`.

## Versiones

`vMAYOR.MENOR.PARCHE`: el parche corrige errores, la menor agrega funciones y la mayor cambia algo que deja de ser compatible.
