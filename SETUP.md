# Pasos después de la instalación

## ✅ Instalación completada

La instalación de dependencias se completó exitosamente. Ahora sigue estos pasos:

## 1. Configurar variables de entorno

### Backend (`games/NinjaProgrammingGame/BackendGame/`)

Crea un archivo `.env` (copia de `.env.example` si existe, o crea uno nuevo):

```env
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/gameplatform?schema=public
JWT_SECRET=tu-secreto-super-seguro-aqui-cambiar-en-produccion
```

### Frontend (`games/NinjaProgrammingGame/FrontendGame/`)

Crea un archivo `.env`:

```env
VITE_API_URL=http://localhost:3000
```

## 2. Configurar base de datos (Backend)

1. Asegúrate de tener PostgreSQL instalado y corriendo
2. Crea una base de datos:
   ```sql
   CREATE DATABASE gameplatform;
   ```
3. Ejecuta las migraciones de Prisma:
   ```bash
   pnpm --filter @games/ninja-backend prisma:generate
   pnpm --filter @games/ninja-backend prisma:migrate
   ```

## 3. Instalar dependencias faltantes (si es necesario)

Si encuentras errores de ESLint o plugins faltantes, ejecuta:

```bash
pnpm install
```

## 4. Ejecutar en desarrollo

### Opción A: Todo en paralelo
```bash
pnpm dev
```

### Opción B: Por proyecto
```bash
# Frontend
pnpm dev --filter @games/ninja-frontend

# Backend
pnpm dev --filter @games/ninja-backend
```

## 5. Verificar que todo funciona

- **Frontend**: Debería abrirse en `http://localhost:5173`
- **Backend**: Debería estar corriendo en `http://localhost:3000`
- **WebSockets**: El backend expone Socket.IO en el mismo puerto

## Notas importantes

- Los paquetes compartidos (`@gameplatform/*`) están configurados como workspaces
- Los path aliases (`@engine`, `@ui`, etc.) están configurados en `tsconfig.base.json` y `vite.config.ts`
- Si cambias algo en los paquetes compartidos, reinicia el servidor de desarrollo

## Solución de problemas

### Error: "Cannot find module '@gameplatform/...'"
- Ejecuta `pnpm install` nuevamente
- Verifica que el paquete esté en `packages/` y tenga un `package.json` válido

### Error: "Cannot find module '@engine/...'"
- Verifica que `vite.config.ts` tenga los aliases configurados
- Reinicia el servidor de desarrollo de Vite

### Error de Prisma
- Asegúrate de que PostgreSQL esté corriendo
- Verifica que `DATABASE_URL` en `.env` sea correcta
- Ejecuta `pnpm --filter @games/ninja-backend prisma:generate`

