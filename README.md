# GamePlatform

Monorepo para una plataforma de juegos web basada en PNPM Workspaces y Turborepo. Cada juego tiene frontend (React + Vite + Pixi.js) y backend (NestJS + Prisma + Socket.IO) separados.

## 🚀 Inicio rápido

1. **Instalar dependencias** (ya completado):
   ```bash
   pnpm install
   ```

2. **Configurar variables de entorno**:
   - Ver `SETUP.md` para instrucciones detalladas
   - Backend: crea `.env` en `games/NinjaProgrammingGame/BackendGame/`
   - Frontend: crea `.env` en `games/NinjaProgrammingGame/FrontendGame/`

3. **Configurar base de datos**:
   ```bash
   # Generar cliente Prisma
   pnpm --filter @games/ninja-backend prisma:generate
   
   # Ejecutar migraciones
   pnpm --filter @games/ninja-backend prisma:migrate
   ```

4. **Ejecutar en desarrollo**:
   ```bash
   # Todo en paralelo
   pnpm dev
   
   # O por proyecto
   pnpm dev --filter @games/ninja-frontend
   pnpm dev --filter @games/ninja-backend
   ```

## Requisitos
- Node.js >= 18.17
- pnpm >= 9
- PostgreSQL (para el backend)

## Scripts principales
- `pnpm install` — instala todas las dependencias del monorepo
- `pnpm dev` — ejecuta todos los dev servers en paralelo
- `pnpm build` — compila todos los proyectos
- `pnpm lint` — ejecuta lint en todos los paquetes
- `pnpm start` — ejecuta los proyectos en modo producción

### Ejecutar por juego (filtros)
- Frontend: `pnpm dev --filter @games/ninja-frontend`
- Backend: `pnpm dev --filter @games/ninja-backend`

## Estructura del monorepo

```
GamePlatform/
├── games/                    # Juegos individuales
│   └── NinjaProgrammingGame/
│       ├── FrontendGame/     # React + Vite + Pixi.js
│       └── BackendGame/      # NestJS + Prisma + Socket.IO
├── packages/                 # Paquetes compartidos
│   ├── ui/                   # Componentes UI comunes
│   ├── engine/               # Motor de juego (Pixi + GSAP)
│   ├── types/                # Tipos TypeScript compartidos
│   ├── utils/                # Utilidades compartidas
│   ├── assets/               # Recursos compartidos
│   └── config/               # Configuraciones (ESLint, Prettier, TS)
├── pnpm-workspace.yaml       # Configuración de workspaces
├── turbo.json                # Pipeline de Turborepo
└── tsconfig.base.json        # Configuración TypeScript base
```

## Variables de entorno

### Backend (`games/NinjaProgrammingGame/BackendGame/.env`)
```env
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/gameplatform?schema=public
JWT_SECRET=tu-secreto-super-seguro
```

### Frontend (`games/NinjaProgrammingGame/FrontendGame/.env`)
```env
VITE_API_URL=http://localhost:3000
```

## Agregar un nuevo juego

1. Copia la carpeta `games/NinjaProgrammingGame` como plantilla
2. Renombra la carpeta al nombre de tu juego
3. Actualiza los nombres en `package.json` de frontend y backend
4. Ajusta las rutas y configuraciones según sea necesario

## Documentación adicional

- **SETUP.md** — Guía detallada de configuración post-instalación
- **games/NinjaProgrammingGame/README.md** — Documentación específica del juego

## Tecnologías

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- Pixi.js (renderizado 2D GPU)
- GSAP (animaciones)
- Zustand (estado global)
- TailwindCSS + Shadcn/UI
- React Router DOM

### Backend
- NestJS + Express
- PostgreSQL + Prisma ORM
- Socket.IO (WebSockets)
- JWT + bcrypt (autenticación)
- class-validator (validación DTOs)



