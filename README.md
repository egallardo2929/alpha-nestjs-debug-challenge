# Alpha ICG NestJS Debug Test

Small NestJS API for project management.

## Requisitos

- Node.js 20+
- npm

## Ejecutar localmente

```bash
npm install
npm run start:dev
```

La API corre en `http://localhost:3000`.

## Ejecutar con Docker

```bash
docker build -t alpha-nestjs .
docker run -p 3000:3000 alpha-nestjs
```

## Probar endpoints

Con curl:

```bash
# Listar proyectos
curl http://localhost:3000/projects

# Obtener proyecto por ID
curl http://localhost:3000/projects/1

# Crear proyecto
curl -X POST http://localhost:3000/projects \
  -H "Content-Type: application/json" \
  -d '{"name":"Nuevo proyecto","status":"active","budget":10000}'

# Actualizar proyecto (parcial)
curl -X PATCH http://localhost:3000/projects/1 \
  -H "Content-Type: application/json" \
  -d '{"budget":999}'

# Eliminar proyecto
curl -X DELETE http://localhost:3000/projects/1
```

O usando el archivo `requests.http` con la extensión REST Client de VS Code.

## Cambios realizados

### Lo que estaba mal en el challenge original

- **Sin validación de entrada** — `main.ts` no tenía `ValidationPipe` global y los DTOs originales eran clases planas sin decoradores. Se agregó `ValidationPipe` con `whitelist` y `forbidNonWhitelisted`, y se decoraron los DTOs con `class-validator`.
- **`findOne` y `update` sin 404** — Al consultar o actualizar un proyecto inexistente, el service retornaba `undefined` en lugar de lanzar un error HTTP. Se cambió para que ambas lancen `HttpException(404)`.
- **`ProjectStatus` en mayúsculas** — El enum usaba `'PLANNED'`, `'ACTIVE'`, `'COMPLETED'` pero la especificación pide minúsculas. Se corrigió.
- **PATCH no era parcial** — `update` asignaba todos los campos sin condicional, pisando valores. Se cambió a asignación solo si el campo está definido, y `UpdateProjectDto` tiene todos los campos opcionales.

### Extras agregados

- **`database.ts`** — Se extrajo la data inicial a un archivo separado que funciona como DB en memoria.
- **Logger** — Se agregó logging en los métodos del service para trazabilidad.
- **`requests.http`** — Actualizado con ejemplos funcionales.
