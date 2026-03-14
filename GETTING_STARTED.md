# Guía paso a paso — Cómo correr el proyecto

---

## Requisitos previos

Antes de empezar, asegúrate de tener instalado:

| Herramienta    | Versión mínima | Verificar          |
| -------------- | -------------- | ------------------ |
| Node.js        | 20+            | `node --version`   |
| npm            | 10+            | `npm --version`    |
| Docker Desktop | cualquiera     | `docker --version` |
| Git            | cualquiera     | `git --version`    |

> Docker Desktop debe estar **abierto y corriendo** antes de continuar.

---

## Paso 1 — Clonar / abrir el proyecto

Si ya tienes la carpeta del proyecto, abre una terminal en esa carpeta:

```bash
cd c:\Users\Usuario\Desktop\IA4Devs\ATS-LTI-Proyect
```

---

## Paso 2 — Instalar dependencias

Instala las dependencias del **backend** y del **frontend** por separado:

```bash
# Dependencias del backend
npm --prefix backend install

# Dependencias del frontend
npm --prefix frontend install
```

> Esto descarga todos los paquetes de `node_modules` en cada carpeta.
> Solo necesitas hacerlo **una vez** (o cuando cambien los `package.json`).

---

## Paso 3 — Crear los archivos de entorno (.env)

El proyecto necesita variables de entorno para conectarse a la base de datos, etc.

```bash
# Crea el .env del backend
copy .env.example backend\.env

# Crea el .env del frontend
copy frontend\.env.example frontend\.env
```

> Los valores por defecto ya están configurados para desarrollo local.
> No necesitas cambiar nada para que funcione.

**¿Qué contiene cada archivo?**

`backend/.env`:

```
NODE_ENV=development
PORT=3000
MONGO_URI=mongodb://localhost:27017/app_db
CORS_ORIGINS=http://localhost:5173
```

`frontend/.env`:

```
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

---

## Paso 4 — Levantar la base de datos (MongoDB en Docker)

```bash
docker compose up -d mongo
```

Verifica que el contenedor esté corriendo:

```bash
docker ps
```

Deberías ver algo como:

```
CONTAINER ID   IMAGE      STATUS          PORTS                      NAMES
abc123def456   mongo:7.0  Up 10 seconds   0.0.0.0:27017->27017/tcp   mongo-db
```

> MongoDB queda corriendo en `mongodb://localhost:27017/app_db`

---

## Paso 5 — Correr el backend

Abre una **nueva terminal** y ejecuta:

```bash
npm --prefix backend run dev
```

Deberías ver:

```
[INFO]  Server running { port: 3000, env: 'development', health: 'http://localhost:3000/api/v1/health' }
[INFO]  MongoDB connected { uri: 'mongodb://localhost:27017/app_db' }
```

Prueba que funciona:

```bash
curl http://localhost:3000/api/v1/health
```

Respuesta esperada:

```json
{ "status": "ok", "timestamp": "...", "uptime": 3.2 }
```

---

## Paso 6 — Correr el frontend

Abre **otra terminal** nueva y ejecuta:

```bash
npm --prefix frontend run dev
```

Deberías ver:

```
  VITE v5.x.x  ready in 300 ms

  ➜  Local:   http://localhost:5173/
```

Abre el navegador en [http://localhost:5173](http://localhost:5173).

---

## Resumen — URLs del proyecto

| Servicio   | URL                                 |
| ---------- | ----------------------------------- |
| Frontend   | http://localhost:5173               |
| Backend    | http://localhost:3000               |
| Health API | http://localhost:3000/api/v1/health |
| Users API  | http://localhost:3000/api/v1/users  |
| MongoDB    | mongodb://localhost:27017/app_db    |

---

## Atajo — Correr todo junto

Si ya tienes las dependencias instaladas y el `.env` creado, puedes levantar backend + frontend en **una sola terminal**:

```bash
# Desde la raíz del proyecto
npm install          # instala concurrently en la raíz
npm run dev          # lanza backend y frontend al mismo tiempo
```

---

## Correr los tests

```bash
# Tests del backend (no necesita Docker)
npm --prefix backend run test

# Tests del frontend
npm --prefix frontend run test
```

---

## Detener todo

Para detener los servidores: `Ctrl + C` en cada terminal.

Para detener MongoDB:

```bash
docker compose down
```

Para detener MongoDB **y borrar los datos**:

```bash
docker compose down -v
```

---

## Solución de problemas comunes

### Error: `ECONNREFUSED mongodb://localhost:27017`

MongoDB no está corriendo. Ejecuta:

```bash
docker compose up -d mongo
```

### Error: `Port 3000 is already in use`

Otro proceso usa el puerto. Encuéntralo y mátalo:

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <número> /F
```

### Error: `Cannot find module` en backend o frontend

Las dependencias no están instaladas. Ejecuta:

```bash
npm --prefix backend install
npm --prefix frontend install
```

### Docker Desktop no responde

Asegúrate de que Docker Desktop esté **abierto** y el motor esté corriendo (ícono en la barra de tareas).
