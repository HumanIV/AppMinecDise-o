# Solarctec - AGENTS.md

## Dev Commands
```bash
npm start      # Dev server at http://localhost:3000
npm run build  # Build to build/ (not dist/)
npm run lint   # ESLint
```

## Tech Stack
- Vite 7.x + React 19.x + CoreUI 5.x
- Plain JS (no TypeScript — esbuild treats `.js` as JSX)
- Redux (sidebar/theme only) + React Router (HashRouter)
- Leaflet for maps, Chart.js for charts

## Project Structure
```
src/
├── services/                         # Global services (cross-module)
│   ├── integracionService.js         # All GA↔RRHH communication + auto-audit logging
│   └── AuditLogService.js            # Immutable audit log (auditLogMinisterio)
├── views/
│   ├── GestionAdministrativa/        # Backoffice ERP — 9 admin modules
│   │   ├── AdminPanel.js             # Aggregate dashboard (reads all 6 services + RRHH)
│   │   ├── BandejaAdministrativa/    # Unified inbox (Tramites + SolicitudActivos + RRHH)
│   │   ├── Tramites/                 # Unified permit/license procedure tracking
│   │   ├── GestionDenuncias/         # Environmental complaint management (admin-side)
│   │   ├── GestionPermisos/          # Environmental permit management (admin-side)
│   │   ├── GestionLicencias/         # Environmental license management (admin-side)
│   │   ├── cuadrillas/               # Field crew/team management
│   │   ├── Inventario/               # Asset/inventory tracking
│   │   ├── Proveedores/              # Supplier management
│   │   └── SolicitudActivos/         # Asset request hub
│   ├── RRHH/                         # Backoffice ERP — 5 admin modules
│   │   ├── PanelRRHH.js              # HR dashboard
│   │   ├── Empleados/                # Employee CRUD + profile
│   │   ├── Expedientes/              # Employee files/documents
│   │   ├── Solicitudes/              # HR requests (vacations, leave, certificates)
│   │   └── EstructuraOrg/            # Organizational chart + plazas
│   ├── usuarios/                     # Citizen portal (public-facing)
│   │   ├── denuncias/                # Citizen submits new environmental complaints
│   │   │                             #   → writes to 'denunciasCiudadano' ⚠️ NOT connected to admin yet
│   │   ├── MisTramites/              # Citizen submits permit/license applications
│   │   │                             #   → writes to 'tramitesMinisterio' ★ SHARED with admin
│   │   ├── perfilUsers/              # Citizen profile (MOCK data, no persistence)
│   │   └── _shared/                  # useToast, useConfirmModal, validations, Venezuela geo data
│   ├── Inicio/                       # Dashboard landing page
│   └── pages/                        # Login, Register, 404, 500
├── components/                       # Global reusable components
├── layout/                           # DefaultLayout (sidebar, header, content)
├── routes.js                         # Lazy-loaded route definitions
├── _nav.js                           # Sidebar navigation (CoreUI CNavGroup/CNavItem)
├── store.js                          # Redux store (sidebarShow + theme only)
├── scss/                             # Styles (CoreUI + custom)
└── index.js                          # Entry point: React root + Redux Provider + Leaflet init + RRHH migration
```

## Entry Point & Router
- `src/index.js` — sets up React root with Redux `<Provider>`, initializes Leaflet (`leafletSetup.js`), runs `ejecutarMigracionRRHH()` data migration once
- `src/App.js` — **HashRouter** (URLs use `/#/route`), lazy-loaded routes via `<DefaultLayout />`
- Routes defined in `src/routes.js` (102 lines), sidebar nav in `src/_nav.js`

## Service Layer ⚠️ CRITICAL

**Components and hooks MUST NEVER access localStorage directly.** All data access goes through services.

### Rules
- Every service is an **object literal** (no classes, no `_delay` simulation)
- Service filenames are **singular, camelCase**: `cuadrillaService.js`, NOT `cuadrillaServices.js`
- Each service owns one `localStorage` key and provides CRUD operations
- All service methods return `{ success, data, error?, message? }`
- Each module has a `services/` directory importing its service, and a `hooks/` directory with custom hooks

### Cross-Module Communication
- **GA ↔ RRHH**: all cross-module reads/writes go through `integracionService` (`src/services/integracionService.js`)
- `integracionService` auto-logs every cross-module write via `AuditLogService`
- Examples: assigning employee to cuadrilla, Bandeja approving RRHH solicitud, RRHH reading cuadrilla info

### Service Template
```js
const STORAGE_KEY = 'somethingMinisterio'
const INITIAL_DATA = [/* fallback seed data */]

function _obtenerDatos() {
  // Read from localStorage, fall back to INITIAL_DATA, seed on first access
}
function _guardarDatos(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function obtenerTodos() { /* ... */ }
function crear(data) { /* ... */ }
function actualizar(id, datos) { /* ... */ }
function eliminar(id) { /* ... */ }

export const somethingService = { obtenerTodos, crear, actualizar, eliminar }
```

### All Services & Their Storage Keys

| Service | File | Storage Key | Module |
|---|---|---|---|
| `empleadoService` | `RRHH/Empleados/services/` | `empleadosMinisterio` | RRHH |
| `expedienteService` | `RRHH/Expedientes/services/` | `expedientesMinisterio` | RRHH |
| `solicitudService` | `RRHH/Solicitudes/services/` | `solicitudesRRHHMinisterio` | RRHH |
| `estructuraOrgService` | `RRHH/EstructuraOrg/services/` | `estructuraOrgMinisterio` | RRHH |
| `cuadrillaService` | `GestionAdministrativa/cuadrillas/services/` | `cuadrillasMinisterio` | GA |
| `tramitesService` | `GestionAdministrativa/Tramites/services/` | `tramitesMinisterio` ★ | GA + usuarios |
| `denunciasService` | `GestionAdministrativa/GestionDenuncias/services/` | `denunciasMinisterio` | GA |
| `permisosService` | `GestionAdministrativa/GestionPermisos/services/` | `permisosMinisterio` | GA |
| `licenciasService` | `GestionAdministrativa/GestionLicencias/services/` | `licenciasMinisterio` | GA |
| `inventarioService` | `GestionAdministrativa/Inventario/services/` | `inventarioMinisterio` | GA |
| `proveedoresService` | `GestionAdministrativa/Proveedores/services/` | `proveedoresMinisterio` | GA |
| `solicitudActivosService` | `GestionAdministrativa/SolicitudActivos/services/` | `solicitudesActivos` | GA |
| `integracionService` | `src/services/` | (multiple keys) | Global |
| `AuditLogService` | `src/services/` | `auditLogMinisterio` | Global |

★ `tramitesMinisterio` is the **only** key shared between citizen portal (`usuarios/MisTramites`) and admin (`GA/Tramites` + `GA/BandejaAdministrativa`).

### Citizen ↔ Admin Data Flow
- **Trámites**: ✅ Integrated — citizen creates via `tramitesService.crearTramite()` → same `tramitesMinisterio` key → admin sees all
- **Denuncias**: ⚠️ Not integrated — citizen creates → `denunciasCiudadano`, admin reads → `denunciasMinisterio` (separate keys, orphaned data)

## Key Conventions
- **Components**: `export default` (PascalCase filenames)
- **Hooks**: Named exports (`export const useX = ...`), in `hooks/` directory per module
- **Services**: Named exports as object literal (`export const xService = { ... }`), in `services/` directory per module
- **Icons**: Import individually from `@coreui/icons`
- **No TypeScript** — plain `.js` with JSX (esbuild handles `.js` as JSX via `vite.config.mjs`)

## Custom Shared Hooks
Always use these instead of native `alert`/`confirm`:
- `useToast()` — Toast notifications (`src/views/usuarios/_shared/useToast.js`)
- `useConfirmModal()` — Confirmation dialogs (`src/views/usuarios/_shared/useConfirmModal.js`)

## CoreUI Patterns
```jsx
import { CContainer, CCard, CCardBody, CButton, CModal } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPlus } from '@coreui/icons'
```

## Notes
- **No tests** — no test framework configured, no test scripts in `package.json`
- **HashRouter** — all routes use hash-based routing (e.g., `/#/Inicio`, `/#/listEmpleados`)
- **Leaflet** — requires `src/leafletSetup.js` imported before app renders (fixes default marker icons)
- **Data migration** — `src/views/RRHH/_shared/migradorDatos.js` runs once at startup to normalize RRHH data (merges vacaciones→solicitudes, normalizes duplicate fields email/correo, salario/salarioBase, skills/habilidades)
- **Build output**: `build/` directory with relative base path `./` for static hosting
- **ESLint 9 flat config** — `eslint.config.mjs` with React + React Hooks + Prettier plugins
- **Dev server**: Vite at port 3000, `src/` path alias configured in `vite.config.mjs`

## Existing Instructions
See `.opencode/skills/coreui-best-practices/SKILL.md` for detailed CoreUI component patterns, CSS classes, and code conventions.
