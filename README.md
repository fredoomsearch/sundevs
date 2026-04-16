## Nota sobre uso de IA y enfoque de análisis

Durante el desarrollo se utilizó asistencia basada en IA para acelerar el análisis del código y la redacción de documentación. El prompt principal proporcionó contexto sobre la arquitectura y el flujo de datos, lo que ayudó a identificar las partes responsables de:
- la transformación de fechas a formato relativo,
- las reglas de negocio para el cálculo del "Hype",
- y la generación del DTO (JSON limpio) que consume el frontend.

Todas las decisiones técnicas, la implementación y las pruebas finales fueron revisadas y validadas manualmente.


# YouTube Hype Tracker - SunDevs Challenge

Aplicacion fullstack que analiza videos de YouTube (mock) y calcula un "Hype Score" para cada uno, destacando visualmente el video mas viral como **Joya de la Corona**.

## Requisitos

- **Node.js** 20 LTS (recomendado; probado con v20.19.5)
- **npm** >= 9

## Estructura del proyecto

Arbol relevante del proyecto. Se omiten directorios generados o locales como `node_modules/`, `dist/`, `.git/` y `.claude/`.

```
sundevs/
├── .gitignore               # Ignora artefactos, logs y archivos locales
├── README.md                # Documentación principal de instalación y arquitectura
├── DECISIONS.md             # Decisiones técnicas, supuestos y problemas resueltos
├── TODO.md                  # Notas de trabajo del challenge
├── backend/                 # NestJS API - procesa el mock y expone /api/videos
│   ├── .gitignore           # Ignora artefactos locales del backend
│   ├── nest-cli.json        # Configuración del CLI de NestJS
│   ├── package.json         # Scripts y dependencias del backend
│   ├── tsconfig.json        # Configuración TypeScript del backend
│   ├── data/
│   │   └── mock-youtube-api.json  # Mock principal que consume el backend
│   └── src/
│       ├── main.ts          # Bootstrap de Nest, CORS y prefijo global /api
│       ├── app.module.ts    # Módulo raíz que importa `VideosModule`
│       ├── common/
│       │   └── utils/
│       │       └── relative-time.ts  # Convierte fechas ISO a texto relativo con JS nativo
│       └── videos/
│           ├── videos.module.ts      # Registra controlador y servicio del dominio videos
│           ├── videos.controller.ts  # Define GET /api/videos
│           ├── videos.service.ts     # Lee el mock, transforma datos y calcula hype
│           └── dto/
│               └── video-response.dto.ts  # Contrato limpio que consume el frontend
├── frontend/                # React + Vite + TypeScript - presentación y consumo de la API
│   ├── .gitignore           # Ignora build y archivos locales del frontend
│   ├── README.md            # Nota breve del frontend; la documentación principal está en raíz
│   ├── package.json         # Scripts y dependencias del frontend
│   ├── eslint.config.js     # Configuración de lint
│   ├── index.html           # HTML base de Vite
│   ├── vite.config.ts       # Configuración del bundler Vite
│   ├── tsconfig.json        # Referencias TS del frontend
│   ├── tsconfig.app.json    # Configuración TS para la app React
│   ├── tsconfig.node.json   # Configuración TS para Vite y tooling
│   ├── public/
│   │   ├── favicon.svg      # Ícono público del sitio
│   │   └── icons.svg        # Sprite SVG adicional del template
│   └── src/
│       ├── main.tsx         # Entrada React
│       ├── index.css        # Reset global mínimo
│       ├── App.tsx          # Fetch a /api/videos y manejo de estados
│       ├── App.css          # Estilos de layout, grid y Joya de la Corona
│       ├── assets/
│       │   ├── hero.png     # Asset visual local
│       │   ├── react.svg    # Asset heredado del template Vite
│       │   └── vite.svg     # Asset heredado del template Vite
│       ├── components/
│       │   ├── CrownVideoCard.tsx  # Card destacada del video con mayor hype
│       │   └── VideoCard.tsx       # Card estándar de cada video en la grilla
│       └── types/
│           └── video.ts     # Interface TS alineada al DTO del backend
```

Rol del backend y del DTO

El backend es responsable de leer el mock original, aplicar las reglas de negocio (cálculo del `hypeScore`, manejo de videos sin `commentCount`, protección contra división por cero) y transformar la fecha de publicación a un texto relativo usando JavaScript puro. El resultado es empaquetado en el DTO definido en `backend/src/videos/dto/video-response.dto.ts` — este DTO es el contrato que consume el frontend.

## Instalacion y ejecucion

### 1. Backend (NestJS)

```bash
cd backend
npm install
npm run start:dev
```

El backend corre en **http://localhost:3000**.
Endpoint principal: `GET http://localhost:3000/api/videos`

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

El frontend corre en **http://localhost:5173**.

> **Importante**: El backend debe estar corriendo primero para que el frontend pueda consumir la API.

## Scripts disponibles

### Backend (ejecutar desde `backend/`)
| Script | Descripcion |
|--------|-------------|
| `npm run start:dev` | Inicia en modo desarrollo con hot-reload |
| `npm run build` | Compila TypeScript a JavaScript |
| `npm run start` | Inicia la app compilada |

### Frontend (ejecutar desde `frontend/`)
| Script | Descripcion |
|--------|-------------|
| `npm run dev` | Inicia servidor de desarrollo Vite |
| `npm run build` | Build de produccion |
| `npm run preview` | Preview del build de produccion |

## Endpoint API

### GET /api/videos

Retorna un array de videos transformados y ordenados por `hypeScore` descendente.

**Respuesta ejemplo (DTO expuesto por el backend):**
```json
[
  {
    "id": "vid_003",
    "title": "TailwindCSS errores comunes - Tutorial",
    "author": "JuniorDev99",
    "thumbnailUrl": "https://via.placeholder.com/300x200/282c34/61dafb?text=TailwindCSS",
    "publishedRelative": "Hace 2 años",
    "hypeScore": 0.308
  }
]
```

## Calculo del Hype Score

```
hypeScore = (likes + comments) / views
```

Reglas especiales:
- Si el titulo contiene "tutorial" (case-insensitive): `hypeScore *= 2`
- Si no existe la propiedad `commentCount` en el JSON: `hypeScore = 0`
- Si `views === 0`: `hypeScore = 0` (evita division por cero)

## Solución de problemas (Troubleshooting)

A continuación hay una lista de problemas y soluciones comunes encontrados durante el desarrollo, especialmente en entornos Windows. Este proyecto fue desarrollado y probado principalmente en **Ubuntu 24.04** (o WSL2 usando Ubuntu 24.04). Si trabajas en Windows recomendamos usar WSL2 o una máquina virtual con Ubuntu para evitar problemas con bindings nativos.

Problemas conocidos y soluciones rápidas:

1. Node incompatible con Vite
  - Síntoma: `Vite requires Node.js version 20.19+ or 22.12+` (estabas en Node 18).
  - Solución: usar Node 20 LTS. Ejemplo (con `nvm`):

```bash
nvm install 20.20.2
nvm use 20.20.2
```

2. Dependencias corruptas / bindings nativos
  - Síntoma: `Cannot find native binding @rolldown/binding-win32-x64-msvc` o errores EBADENGINE.
  - Solución: eliminar dependencias y reinstalar en cada proyecto:

```bash
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

En Windows puedes eliminar `node_modules` con PowerShell:

```powershell
Set-Location backend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install

Set-Location ../frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

3. `vite` o `nest` no reconocidos
  - Causa: dependencias no instaladas globalmente o no instaladas en el proyecto.
  - Solución:
    - Ejecuta `npm install` en los directorios `frontend` y `backend`.
    - Usa los scripts npm (`npm run dev`, `npm run start:dev`) para llamar a las binarios locales.
    - Si quieres CLI global: `npm i -g @nestjs/cli` o `npm i -g vite`, aunque no es necesario.

4. Errores de red al instalar Node (nvm)
  - Síntoma: fallos `connectex` o descargas bloqueadas.
  - Solución: revisar firewall/antivirus, usar una red diferente o descargar Node manualmente.

5. Vulnerabilidades reportadas por npm
  - `npm install` puede mostrar advertencias (ej. `17 vulnerabilities`).
  - No bloquean la ejecución, pero es recomendable ejecutar `npm audit` / `npm audit fix` y revisar dependencias antes de producción.

Flujo recomendado (rápido) — Ubuntu / WSL2 (recomendado)

```bash
# en Ubuntu / WSL2
nvm install 20.20.2
nvm use 20.20.2

# backend
cd backend
rm -rf node_modules package-lock.json
npm install
npm run start:dev

# frontend (nuevo terminal)
cd ../frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

Notas:
- El proyecto fue desarrollado y probado con Ubuntu 24.04 + Node 20.x; si usas Windows, WSL2/Ubuntu es la opción más estable para evitar problemas con bindings nativos.
- Si necesitas, incluye en el formulario o README que tu entorno es Windows y proporciona logs; así se podrá reproducir el error.
