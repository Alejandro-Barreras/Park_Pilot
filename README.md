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