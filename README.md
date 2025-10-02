# Velver Skill-Check (React + Node)

## Requisitos

- Node 18+
- Dos terminales (server y client)

## Cómo correr

### Server

```bash
cd server
npm i
npm run dev
Client
bash
Copy code
cd client
npm i
npm run dev
API: http://localhost:4000

Web: http://localhost:5173

Endpoints objetivo (a implementar/validar)
GET /api/users?search=&page=&limit= → lista paginada de usuarios (total y items)

POST /api/users → crear usuario { name, email, city }

PATCH /api/users/:id → alternar estado active

Qué viene “en blanco”
Cliente
src/api/client.js → funciones fetch/create/toggle con TODOs

src/components/UserForm.jsx → formulario con TODOs

src/components/UsersTable.jsx → tabla con TODOs

src/hooks/useDebouncedValue.js → hook con TODOs

src/App.jsx / src/main.jsx → integración React Query y UI con TODOs

src/styles.css → estilos con TODOs

Servidor
server/index.js → bootstrap con TODOs

server/routes.js → rutas y lógica con TODOs

server/data.js → fuente de datos en memoria (definir USERS)

server/utils/cache.js → helper para ETag con TODOs

Tareas para el candidato
CLIENT-01: Implementar useQuery con debounce en búsqueda y evitar refetch loops.

CLIENT-02: Optimizar tabla con useMemo/useCallback.

CLIENT-03: Completar UserForm y client.js (create/fetch/toggle).

SERVER-01: Implementar paginación real en GET /api/users y exponer total.

SERVER-02: Validación robusta en POST /api/users (zod) y evitar emails duplicados (409).

SERVER-03: Implementar toggle booleano en PATCH /api/users/:id.

SERVER-04 (bonus): ETag/304 en GET /api/users.

Criterios de evaluación (100 pts)
Arranque y funcionamiento (10)

Front: React Query + optimizaciones (25)

Back: paginación + validación + toggle (40)

Calidad de código y README (20)

Bonus: ETag/304 (5)

Objetivo
Demostrar dominio de:

Node.js + Express → rutas, validaciones, paginación, cache condicional

React + React Query → datos async, hooks de optimización, estados de carga/errores

Integración cliente-servidor y buenas prácticas

Notas
No se requiere DB: la data es en memoria.

Mantén el código claro, pequeño y probado (happy path + errores).

Documenta decisiones relevantes en este README.
--------------------------------------------------------------------------------------------------------------------------------------

Este skill-check tiene server (Node + Express) y client (React + React Query).

Cómo correr
cd server
npm i
npm run dev   # http://localhost:4000

cd client
npm i
npm run dev   # http://localhost:5173


El client llama a /api (ruta relativa). Vite lo proxyea a "http://localhost:4000" para evitar CORS.
Esto se configura en client/vite.config.js → server.proxy['/api'].

Endpoints implementados

GET /api/users?search=&page=&limit= → lista paginada con { total, items }.

POST /api/users → crea { name, email, city } (valida con Zod, 409 si email existe).

PATCH /api/users/:id → alterna active (404 si no existe).

Bonus: ETag/304 en GET (cache condicional).

Estructura (mapeo rápido)

El enunciado pedía algunos archivos “sueltos”. Yo lo organicé en capas para que se lea mejor y sea fácil de mantener:

Server
server/
  index.js                 # bootstrap Express, CORS, JSON, logs, /api
  routes.js                # monta /users
  data.js                  # 120 usuarios en memoria
  utils/cache.js           # etagFor(payload)
  config/cors.js           # whitelist y preflight
  middlewares/errorHandler.js
  endpoints/users/
    route.js               # rutas GET/POST/PATCH
    controller.js          # adaptación req/res
    service.js             # reglas de negocio (paginación, validación, etc.)
    dao.js                 # acceso a "datos" en memoria

Client
client/
  src/
    App.jsx
    main.jsx               # React Query Provider + estilos
    style.css              # estilos base (con Bootstrap)
    hooks/useDebouncedValue.js
    infrastructure/
      http/fetchClient.js  # cliente HTTP; desenvuelve { data } del server
      config/queryClient.js
    application/users/
      users.keys.js
      users.service.rq.js  # React Query (queries + mutations)
    presentation/components/users/
      UsersTable.jsx
      UserForm.jsx
    pages/
      UsersPage.jsx        # búsqueda + paginación + modal "Nuevo usuario"
    presentation/components/common/Modal.jsx




src/api/client.js → ahora es src/infrastructure/http/fetchClient.js

src/components/UserForm.jsx y src/components/UsersTable.jsx → están en presentation/components/users/
----

Lo importante que cumple el front:

React Query + debounce: useDebouncedValue(300ms) para no refetchear por tecla, keepPreviousData para evitar parpadeos al paginar, staleTime: 5000.

Optimización: UsersTable usa useMemo/useCallback.

Mutaciones: crear y togglear con invalidación de caché (opcional: toggle optimista).

UI: Bootstrap (tabla, formulario, badges) + modal “Nuevo usuario”.

Errores y estados: loading, error y actualizando visibles.
---------------------------------------------------------

Lo importante que cumple el back:

Paginación real (page, limit, total) y filtro por search (name/email/city, case-insensitive).

Validación Zod en POST /api/users (name ≥ 2, email válido, city ≥ 2).

409 duplicados si el email ya existe (case-insensitive).

Toggle en PATCH /api/users/:id con 404 si no existe.

ETag/304: si envías If-None-Match con el ETag actual, responde 304 sin cuerpo.
--------------------------------------------------------------

Cómo probar (smoke tests):

GET paginado:

GET http://localhost:4000/api/users?page=1&limit=5 → 200 con { total, items: [5] }.

Filtro:

GET http://localhost:4000/api/users?search=monterrey&limit=5 → items de Monterrey.

Crear:

POST http://localhost:4000/api/users con body {"name":"Ana","email":"ana@x.com","city":"Qro"} → 201.

Repetir con el mismo email → 409.

Toggle:

PATCH http://localhost:4000/api/users/1 → cambia active. Con id inexistente → 404.

ETag (bonus):

Haz un GET /api/users, copia el ETag de la respuesta.

Vuelve a hacer GET con header If-None-Match: <ETag> → 304.
```
