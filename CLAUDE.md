# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Next.js 16 (App Router, Turbopack) social-network web client, organized as feature modules. TypeScript strict mode throughout.

> **Next.js 16 breaking changes:** this repo uses `src/proxy.ts` — Next 16 renamed Middleware to Proxy, and the API differs from what you may know as `middleware.ts`. Do NOT create or edit a `middleware.ts` file. If unsure about any Next.js 16 API, check `node_modules/next/dist/docs/` rather than relying on training-data knowledge — this version has breaking changes.

## Commands

```bash
yarn dev          # dev server with Turbopack
yarn build        # production build
yarn start        # run production build
yarn check        # prettier --write ./src && eslint ./src --fix (preferred over lint/format separately)
yarn lint         # eslint ./src
yarn lint:fix     # eslint ./src --fix
yarn format       # prettier --write ./src
yarn typecheck    # tsc --noEmit
yarn analyze      # ANALYZE=true next build (bundle analysis)
pnpm dlx shadcn@latest add <name>   # add a shadcn primitive into src/shared/components/ui
```

- Package manager is `yarn` (`packageManager: yarn@1.22.22` in `package.json`), despite a stray `pnpm-workspace.yaml`.
- There is no test runner configured in this repo.
- Prettier (`.prettierrc.json`) formats; ESLint (`eslint.config.mjs`, based on `eslint-config-next`) lints — this replaced Biome, which was removed. `eslint-config-prettier` disables ESLint formatting rules so the two tools never fight over the same line.
- `lint-staged` config exists in `package.json` (`*.{ts,tsx}` → `prettier --write` then `eslint --fix`, `*.{json,css,md}` → `prettier --write`) and `commitlint.config.js` defines Conventional Commits rules, but there is no `.husky/` directory or git hook wiring them up right now — don't assume commits are auto-linted or auto-formatted; run `yarn check` yourself before committing.

## Architecture

### Dependency direction (one-way, enforced)

```
app/  →  features/<x>/  →  services/<domain>/
              ↓                    ↓
            shared/  ←─────────────┘
```

- `shared/` must never import from `features/` or `services/`.
- Features must not import another feature's internals — anything needed by 2+ features belongs in `shared/` (state/UI) or `services/` (API calls). The one deliberate exception is `features/editor` — see below.
- Cross-layer imports always use the `@/` alias; avoid deep relative imports (`../../../`).

| Layer                  | Responsibility                                                                                                                                                                                                                              |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/`             | Routing only — thin pages/layouts that compose a feature's top-level component. Route groups `(auth)`, `(user)`, `(admin)` express access boundaries, not feature ownership; access is enforced in `src/proxy.ts`, not duplicated per-page. |
| `src/features/<name>/` | Self-contained domain module: `components/{atoms,molecules,organisms,pages}/`, `hooks/`, `stores/`, `types/`, `utils/`, plus `schemas/`/`config/` where relevant. Public surface is usually exported through `index.ts` (not consistently done — see `editor` below). |
| `src/services/<domain>/` | All HTTP calls plus their TanStack Query key factories, one directory per **backend domain** (not per frontend feature) — e.g. `admin`, `auth`, `message`, `notifications`, `online`, `posts`, `profile`, `search`. Shared across any feature that needs that domain's data. |
| `src/shared/`          | Infrastructure and code reused by 2+ features (Zustand stores, query client, shadcn UI primitives, route config) — everything except HTTP calls, which live in `services/`.                                                                |

Current feature modules: `admin, auth, chatbox, editor, follow, home, message, notifications, post, profile, search, setting`.

Two modules don't fit the "isolated domain" pattern — know these before assuming a feature only affects itself:

- **`features/editor`** is a shared Tiptap rich-text editor with no `index.ts` barrel; it's imported via deep paths (`@/features/editor/components/organisms/editor-root`, `@/features/editor/preset/post-editor`, `@/features/editor/hooks/use-app-editor`) directly by `admin` (FAQ form), `message` (composer), and `post` (edit-post modal). Treat it as a cross-feature dependency, not admin- or post-owned.
- **`notifications`** the name is shared by three unrelated things: `features/notifications/` (bell UI), `shared/stores/notification-store.ts` (client-side notification state), and `services/notifications/` (API + query keys). Don't assume one implies the others.

### Auth/role gate (`src/proxy.ts`)

Reads `access-token`/`refresh-token` cookies, decodes the JWT with `jwt-decode` to get `scope` (role) and expiry, then redirects based on `GUEST_ONLY_PATHS`, `USER_PATHS`, and `ROUTES.ADMIN.PREFIX` (all defined in `src/shared/config/routes.ts`). Do not duplicate this redirect logic elsewhere unless there's a real need.

### API layer — everything lives in `src/services/`

All HTTP calls go through the non-throw wrappers in `src/services/core/api-service.ts` (`apiGet/apiPost/apiPut/apiPatch/apiDelete`). Never import `axios` or the axios instance directly outside `src/services/core/`.

- `src/services/core/axios-instance.ts` — the single axios instance (`baseURL` from `NEXT_PUBLIC_API_DOMAIN`/`NEXT_PUBLIC_API_VERSION`, `withCredentials: true`). Request interceptor attaches `Authorization: Bearer <token>` from the `access-token` cookie except for `PUBLIC_ENDPOINTS` (login/register/send-otp/valid-otp). Response interceptor handles 401 by refreshing via `token-manager.ts` (`POST /auth/refresh-token`), queuing concurrent requests while a refresh is in flight, and dispatching a `window` event `auth:expired` if the refresh itself fails.
- `src/services/core/api-service.ts` — **non-throw** contract: on failure, returns `error.response.data` or a caller-supplied `fallback` (a value or a `() => value` thunk), defaulting to `null`; it never throws. `apiGet` additionally swallows a canceled request (`CanceledError`) by returning `null`. Callers must treat a falsy/`null` return as the failure case instead of wrapping calls in `try/catch`.
- `src/services/<domain>/` — one folder per backend domain, each holding its `*-api.ts` call functions and a colocated `<domain>.key.ts` TanStack Query key factory (e.g. `services/posts/posts-api.ts` + `services/posts/post.key.ts`, used by `home`, `follow`, `post`, and `profile`). There is no more per-feature `features/<x>/api/` directory — everything HTTP-related is consolidated here, organized by what the backend exposes rather than which frontend feature happens to call it.

When adding a new API call, check whether a matching domain folder already exists under `src/services/` before creating a new one.

### State management

- **Server state → TanStack Query.** Query client factory: `src/shared/lib/query-client.ts` (`getQueryClient()` — new client per request on the server, singleton in the browser). Defaults: `staleTime: 5m`, `gcTime: 10m`, `retry: 2` (`0` for mutations), `refetchOnWindowFocus: false`. Query hooks live in `features/<x>/hooks/`; query keys colocate with their domain under `src/services/<domain>/<domain>.key.ts` (not in `shared/`).
- **Client/global state → Zustand.** Cross-cutting stores live in `src/shared/stores/` (`admin-store`, `message-store`, `notification-store`, `owner-account-store`, `popup-store`, `theme-store`, `use-conversation-store`, `valid-refresh-token-store`, `websocket-store`) — they're in `shared` specifically because the axios interceptor and proxy-adjacent code depend on them, and `shared` can't import from `features`. Feature-local stores go in `features/<x>/stores/`; today only `home` has one (`features/home/stores/timeline-store.ts`) — every other feature has no `stores/` directory at all.
- Never put server-fetched data into Zustand — that's TanStack Query's job.

### Providers

`src/shared/components/providers.tsx` composes `QueryClientProvider → ThemeProvider → children`, plus a `sonner` `Toaster` and `ReactQueryDevtools` (dev only). Mounted once from the root `layout.tsx`.

## Conventions

| Artifact                    | Convention             | Example             |
| --------------------------- | ---------------------- | ------------------- |
| Files                       | `kebab-case`           | `login-form.tsx`    |
| Components                  | `PascalCase` export    | `LoginForm`         |
| Hooks                       | `use-kebab-case.ts`    | `use-login-form.ts` |
| API/store/schema/type files | `kebab-case.ts`        | `timeline-store.ts` |
| Props interfaces            | `ComponentNameProps`   | `StoryItemProps`    |
| Constants                   | `SCREAMING_SNAKE_CASE` | `MAX_RETRY_COUNT`   |

- No `any` — use `unknown`, generics, or type guards.
- No hardcoded route strings — use `ROUTES` from `src/shared/config/routes.ts`.
- Forms are schema-first: Zod schema + `zodResolver`, form values typed via `z.infer`.
- Server Components by default; add `"use client"` only when state/effects/handlers/browser APIs are actually needed.
