# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## What This Is

Auth-front is a React SPA that consumes the auth-min backend API. It handles authentication flows (login, register, token refresh), user management, RBAC (roles/permissions), and device session management. Built with Feature-Sliced Design (FSD) architecture.

## Commands

```bash
# Development
pnpm dev              # Start dev server (port 5173, proxy /api -> localhost:3000)
pnpm build            # TypeScript check + Vite build
pnpm preview          # Preview production build

# Testing (Vitest + Testing Library)
pnpm test             # Run tests once
pnpm test:watch       # Watch mode

# Code quality
pnpm lint:check       # ESLint check
pnpm lint             # ESLint fix
pnpm format:check     # Prettier check
pnpm format           # Prettier fix
```

## Stack

- **React 19** + **TypeScript** + **Vite**
- **TanStack Router** - type-safe routing
- **TanStack Query (React Query v5)** - server state, cache, data fetching
- **Axios** - HTTP client with refresh token interceptor
- **Zustand** - client state (auth store)
- **React Hook Form** - forms with native validation (no schema lib)
- **Tailwind CSS v4** + **shadcn/ui** - styling and components
- **Lucide React** - icons
- **Sonner** - toast notifications
- **Vitest** + **Testing Library** - tests
- **MSW** - API mocking for development/tests

## Architecture: Feature-Sliced Design (FSD)

```
src/
├── app/              # Global setup: providers, router, styles
├── pages/            # Route compositions (compose widgets + features)
├── widgets/          # Large UI blocks (Sidebar, Header, UserTable)
├── features/         # User actions (login-form, create-role, revoke-device)
├── entities/         # Domain models with UI (User card, Role badge)
├── shared/           # Reusable: api/, ui/, lib/, config/
```

### Import Rule (STRICT)

Layers can ONLY import from layers below them. Never upward.

```
app -> pages -> widgets -> features -> entities -> shared
```

- `shared/` can NOT import from `entities/`, `features/`, etc.
- `entities/` can NOT import from `features/`, `widgets/`, etc.
- `features/` can NOT import from `widgets/`, `pages/`, etc.
- Each layer folder is self-contained with its own `ui`, `model`, and `api` files

### Feature structure convention

```
features/auth/login-form/
├── ui.tsx          # React component
├── model.ts        # State/hooks logic
└── api.ts          # API calls (uses shared/api/client)
```

### Entity structure convention

```
entities/user/
├── model.ts        # TypeScript interfaces/types
├── api.ts          # API calls for this entity
└── ui.tsx          # Presentational components (<UserCard />, <UserAvatar />)
```

## Backend Integration

- Backend: auth-min (NestJS) runs on port 3000
- Vite proxies `/api/*` to `http://localhost:3000`
- Axios client at `shared/api/client.ts` handles:
  - Auto-attach JWT Bearer token from localStorage
  - Auto-refresh token on 401 responses
  - Redirect to /login on refresh failure
- Token storage: `shared/lib/token-storage.ts` (localStorage)

## Key Patterns

**No validation library** - React Hook Form native validation only. Heavy validation lives in the backend (class-validator). Frontend validates only for UX (required fields, email format, min length).

**TanStack Query for server state** - All API data goes through useQuery/useMutation. No manual loading/error state management.

**Zustand for client state** - Auth state only (current user, tokens, permissions). Keep it minimal.

**No Either pattern on frontend** - Unlike the backend, we use standard try/catch with Axios error handling. API errors are typed via `shared/api/types.ts`.

## Path Aliases

`@/*` -> `src/*`

## Development Workflow

```bash
# Terminal 1 - Backend
cd ../auth-min && pnpm dev          # port 3000

# Terminal 2 - Frontend
cd ../auth-front && pnpm dev        # port 5173 (proxy -> 3000)
```

## Adding a New Feature

1. Create feature folder in `src/features/<domain>/<feature-name>/`
2. Add `api.ts` with the API call using `apiClient` from `@/shared/api/client`
3. Add `model.ts` with hooks/state if needed
4. Add `ui.tsx` with the React component
5. Use the feature in the appropriate page at `src/pages/<page>/`

## Adding a New Entity

1. Create entity folder in `src/entities/<entity-name>/`
2. Add `model.ts` with TypeScript interfaces
3. Add `api.ts` with query/mutation hooks (TanStack Query)
4. Add `ui.tsx` with presentational components (optional)

## Conventions

- Functional components only (no classes)
- Named exports (no default exports)
- File names in kebab-case
- Component names in PascalCase
- Hooks prefixed with `use`
- API query keys follow pattern: `[entity, action, ...params]`

## Roadmap

### Etapa 1 - Auth base
- [ ] Zustand auth store (user, tokens, isAuthenticated, permissions)
- [ ] Feature: login-form (ui + api POST /auth/login)
- [ ] Feature: register-form (ui + api POST /users)
- [ ] TanStack Router setup com rotas /login, /register, /dashboard
- [ ] Auth guard (rota protegida redireciona para /login)
- [ ] Page: login (compoe login-form)
- [ ] Page: register (compoe register-form)
- [ ] Page: dashboard (placeholder protegido)

### Etapa 2 - Layout e navegacao
- [ ] Widget: header (user info + logout button)
- [ ] Widget: sidebar (navegacao baseada em roles/permissions)
- [ ] Layout autenticado (header + sidebar + content area)
- [ ] Feature: logout-button

### Etapa 3 - Gestao de usuarios
- [ ] Entity: user api.ts (GET /users, GET /users/:id, DELETE /users/:id)
- [ ] Entity: user ui.tsx (UserCard, UserAvatar)
- [ ] Widget: user-table (listagem com acoes)
- [ ] Page: users (compoe user-table)

### Etapa 4 - RBAC (Roles e Permissions)
- [ ] Entity: role api.ts (GET /roles, POST /roles)
- [ ] Feature: create-role (form + api)
- [ ] Feature: assign-role (form + api POST /roles/assign)
- [ ] Feature: remove-role (acao + api POST /roles/remove)
- [ ] Entity: permission api.ts (GET /permissions, POST /permissions)
- [ ] Feature: create-permission (form + api)
- [ ] Page: roles (listagem + create + assign)

### Etapa 5 - Device sessions
- [ ] Entity: session api.ts (GET /devices)
- [ ] Entity: session ui.tsx (DeviceCard)
- [ ] Feature: revoke-device (acao + api)
- [ ] Feature: revoke-all-devices (acao + api)
- [ ] Page: devices (listagem + acoes de revoke)

### Etapa 6 - Polish
- [ ] shadcn/ui components (Button, Input, Card, Table, Dialog)
- [ ] Error handling global (toast de erros da API)
- [ ] Loading states (skeletons)
- [ ] Responsividade
- [ ] MSW handlers para desenvolvimento offline
- [ ] Testes unitarios das features criticas (login, auth guard)
