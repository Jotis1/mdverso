# MDverso

API REST construida con Next.js App Router para gestionar carpetas y posts en formato Markdown, con soporte para generación de informes mediante IA.

## Stack

- **Next.js 15** — App Router, Route Handlers
- **Prisma 7** — ORM con PostgreSQL
- **Zod** — validación de esquemas
- **Anthropic SDK** — generación de informes con tool calling

## Estructura de la API

### Folders

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/folders` | Lista paginada de carpetas |
| POST | `/api/folders` | Crear carpeta |
| GET | `/api/folders/:slug` | Obtener carpeta con sus posts |
| PATCH | `/api/folders/:slug` | Actualizar carpeta |
| DELETE | `/api/folders/:slug` | Eliminar carpeta (posts → `folderId: null`) |

### Posts

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/posts` | Lista paginada de posts |
| POST | `/api/posts` | Crear post (carpeta opcional) |
| GET | `/api/posts/:slug` | Obtener post |
| PATCH | `/api/posts/:slug` | Actualizar post |
| DELETE | `/api/posts/:slug` | Eliminar post |

## Paginación

Todos los endpoints de listado aceptan `limit` (defecto: `10`, máx: `100`) y `page` (defecto: `1`).

```
GET /api/posts?limit=20&page=2
GET /api/posts?folderSlug=mi-carpeta
```

La respuesta incluye:

```json
{
  "data": [],
  "pagination": {
    "total": 42,
    "totalPages": 3,
    "page": 2,
    "limit": 20,
    "hasNextPage": true,
    "hasPrevPage": true
  }
}
```

## Variables de entorno

```env
DATABASE_URL=postgresql://user:password@localhost:5432/mdverso
```

## Instalación

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```