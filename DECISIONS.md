# Decisiones Tecnicas - YouTube Hype Tracker

## Enfoque general

Se construyo una aplicacion fullstack desacoplada: backend NestJS como API REST y frontend React como SPA. La logica de negocio (calculo de hype, formateo de fechas, transformacion de datos) vive 100% en el backend, y el frontend solo consume y presenta.

## Stack elegido

### Backend: NestJS
- **Por que NestJS**: Framework opinado con arquitectura modular (modulos, servicios, controladores). Facilita estructura limpia sin configuracion manual.
- **Sin ORM ni base de datos**: El mock se lee directamente del filesystem con `readFileSync`. Es la forma mas simple dado que el JSON no cambia en runtime.

### Frontend: React + Vite + TypeScript
- **Por que Vite**: Setup instantaneo, HMR rapido, zero-config para React+TS.
- **Sin librerias de estado**: Solo `useState` + `useEffect` nativos de React. Para una sola llamada API no se justifica Redux, Zustand ni React Query.
- **Sin libreria de CSS**: CSS puro en un solo archivo. El scope del proyecto es pequeno y no necesita CSS Modules, Tailwind ni styled-components.

## Decisiones de diseno

### Fecha relativa sin librerias
Se implemento `getRelativeTime()` en JavaScript nativo usando aritmetica de `Date.now()` - sin moment.js, date-fns, ni dayjs. Soporta segundos, minutos, horas, dias, semanas, meses y anos. Todo en espanol.

### Calculo del Hype Score
Formula: `(likes + comments) / views`

Reglas de negocio implementadas:
1. **Multiplicador tutorial**: Si el titulo contiene "tutorial" (case-insensitive con regex `/tutorial/i`), el score se multiplica por 2.
2. **Sin comentarios**: Si el video no tiene propiedad `commentCount` en el JSON original (como vid_012 y vid_045), el hypeScore es 0.
3. **Cero vistas**: Si `viewCount === "0"`, hypeScore es 0 para evitar division por cero.
4. **Precision**: Se redondea a 4 decimales para presentacion limpia.

### Distincion entre "sin commentCount" y "commentCount: 0"
Es importante diferenciar:
- `commentCount` **no existe** en el JSON -> hypeScore = 0 (no se puede calcular)
- `commentCount: "0"` **existe** pero vale 0 -> se calcula normalmente (score sera bajo pero valido)

### Ordenamiento
Los videos se devuelven ordenados por hypeScore descendente desde el backend. El frontend los muestra en ese orden directamente.

### "Joya de la Corona"
El primer video del array (mayor hypeScore) se renderiza como `CrownVideoCard` con un diseno diferenciado: borde dorado, badge "Joya de la Corona", layout horizontal y overlay del score.

## Organizacion del codigo

### Backend
```
src/
├── main.ts                    # Bootstrap, CORS, prefijo /api
├── app.module.ts              # Modulo raiz
├── videos/
│   ├── videos.module.ts       # Modulo de videos
│   ├── videos.controller.ts   # GET /api/videos
│   ├── videos.service.ts      # Logica de negocio
│   └── dto/
│       └── video-response.dto.ts  # Contrato de salida
└── common/
    └── utils/
        └── relative-time.ts   # Utilidad de fecha relativa
```

### Frontend
```
src/
├── App.tsx                    # Componente raiz con fetch + estados
├── App.css                    # Todos los estilos
├── components/
│   ├── CrownVideoCard.tsx     # Card destacada (video #1)
│   └── VideoCard.tsx          # Card normal del grid
└── types/
    └── video.ts               # Interface TypeScript del video
```

## Supuestos y simplificaciones

1. **Mock estatico**: El JSON se lee del filesystem, no de una API real de YouTube.
2. **Sin paginacion**: 50 videos se cargan todos de una vez.
3. **Sin tests unitarios**: Se priorizo funcionalidad completa sobre cobertura de tests.
4. **CORS abierto a localhost**: Solo permite `localhost:5173` y `localhost:3001`.
5. **Sin autenticacion**: No se requiere para este challenge.

## Problemas encontrados y resolucion

1. **Videos sin `commentCount`**: vid_012, vid_045 no tienen la propiedad. Solucion: se detecta con `commentCount !== undefined` y se asigna hypeScore = 0.
2. **Videos con 0 vistas**: vid_007, vid_023 tienen viewCount "0". Solucion: guard clause para evitar division por cero.
3. **Tutorial case-insensitive**: Titulos como "TuToRiaL", "tUtOriAl", "tutorial" deben matchear. Solucion: regex `/tutorial/i`.
4. **Strings numericos**: La API mock devuelve todos los contadores como strings ("64076"). Solucion: `parseInt()` con fallback a 0.
