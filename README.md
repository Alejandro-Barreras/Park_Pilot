# Park_Pilot
Proyecto de datadriven.day

## Resumen
Park_Pilot es un monorepo pnpm con varias aplicaciones y librerías:
- Frontends desplegables en `artifacts/` (por ejemplo `artifacts/park-pilot`).
- Librerías compartidas en `lib/` (clientes API pre-generados, esquemas Zod, etc.).
- Scripts utilitarios en `scripts/`.

## Comandos útiles
- Desarrollo del frontend ParkPilot:
  - pnpm --filter @workspace/park-pilot run dev
- Build y typecheck (desde la raíz):
  - pnpm run typecheck
  - pnpm run build
- Typecheck (tsc con project references):
  - pnpm run typecheck  # ejecuta `tsc --build --emitDeclarationOnly`

## Estructura (simplificada)
```mermaid
graph TD
  Root[Park_Pilot]
  Root --> artifacts[artifacts/]
  artifacts --> park[artifacts/park-pilot]
  artifacts --> mockup[artifacts/mockup-sandbox]
  Root --> lib[lib/]
  lib --> api_client[lib/api-client-react]
  lib --> api_spec[lib/api-spec]
  Root --> scripts[scripts/]
```

## Flujo rápido de desarrollo y despliegue
```mermaid
flowchart LR
  Dev[Desarrollador] -->|dev| ParkDev["pnpm --filter @workspace/park-pilot run dev"]
  ParkDev --> Preview["Preview local (puerto configurado en .replit-artifact)"]
  RootBuild["pnpm run build (root)"] --> Typecheck["tsc --build --emitDeclarationOnly"]
  RootBuild --> PackageBuild["esbuild / Vite / bundler por paquete"]
  PackageBuild --> Dist["artifacts/*/dist"]
```

## Despliegue en Vercel

Instrucciones mínimas para desplegar la app park-pilot en Vercel desde este monorepo.

Requisitos y recomendaciones
- Usar pnpm: dejar pnpm-lock.yaml en la raíz para que Vercel use pnpm automáticamente.
- Asegurarse de que la build de la app produce artifacts/park-pilot/dist (o ajustar distDir en vercel.json).
- Mover assets estáticos necesarios a artifacts/park-pilot/public si usas attached_assets.

Pasos (local, macOS)
1. Instalar la CLI Vercel y hacer login:
   - npm i -g vercel
   - vercel login
2. Desplegar desde la raíz del repo:
   - vercel --prod
   - Si se pregunta por el directorio del proyecto, seleccionar la raíz del repo. Vercel usará vercel.json para construir el paquete correcto.
3. Opcional (build manual antes del deploy):
   - pnpm --filter @workspace/park-pilot run build
   - vercel --local-config vercel.json --prod

Variables de entorno
- Añadir en Project Settings → Environment Variables en Vercel según las necesite la app.

Archivos creados / ubicaciones
- vercel.json
  <!-- Archivo creado en: /Users/AlejandroBarreras/Documents/iaunison/Park_Pilot/vercel.json -->
  <!-- Este archivo ya contiene la configuración necesaria. -->
- .vercelignore
  <!-- Archivo creado en: /Users/AlejandroBarreras/Documents/iaunison/Park_Pilot/.vercelignore -->
  <!-- Contiene exclusiones recomendadas. -->
- scripts/prepare-assets.sh
  <!-- Script creado en: /Users/AlejandroBarreras/Documents/iaunison/Park_Pilot/scripts/prepare-assets.sh -->
  <!-- Ejecuta: sh scripts/prepare-assets.sh para copiar attached_assets → artifacts/park-pilot/public -->

Comando útil en package.json (raíz)
- "vercel:build": "pnpm --filter @workspace/park-pilot run build"
  <!-- Para añadirlo: abrir /Users/AlejandroBarreras/Documents/iaunison/Park_Pilot/package.json y pegar el script dentro de "scripts". -->

Notas
- Si la build de tu paquete sale a otra carpeta distinta de `dist`, actualiza `distDir` en vercel.json.
- Si necesitas copiar attached_assets a public automáticamente, ejecuta: sh scripts/prepare-assets.sh

## Puntos de interés en el repositorio
- Frontend ParkPilot y artefacto Replit: [artifacts/park-pilot/.replit-artifact/artifact.toml](artifacts/park-pilot/.replit-artifact/artifact.toml)
- Requisitos del frontend (paquetes e imágenes): [artifacts/park-pilot/requirements.yaml](artifacts/park-pilot/requirements.yaml)
- Ejemplo de assets públicos: [attached_assets/index_1774733607639.html](attached_assets/index_1774733607639.html)
- Configuración de TypeScript base: [tsconfig.base.json](tsconfig.base.json)

## Componentes React relevantes
- Componente calendario (ParkPilot): [`Calendar`](artifacts/park-pilot/src/components/ui/calendar.tsx) y [`CalendarDayButton`](artifacts/park-pilot/src/components/ui/calendar.tsx)
- Componente calendario (Mockup sandbox): [`Calendar`](artifacts/mockup-sandbox/src/components/ui/calendar.tsx) y [`CalendarDayButton`](artifacts/mockup-sandbox/src/components/ui/calendar.tsx)

## Archivos principales
- [README.md](README.md)
- [replit.md](replit.md)
- [package.json](package.json)