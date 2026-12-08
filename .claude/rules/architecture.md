# Architecture rules

## Layers

| Layer                  | Holds                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------- |
| `src/app/`             | Routing only: pages, layouts, `not-found`. No business logic.                                     |
| `src/features/<name>/` | One self-contained domain module per product feature.                                             |
| `src/services/<name>/` | Every HTTP call and its query-key factory, grouped by **backend** domain, not by calling feature. |
| `src/shared/`          | Anything used by 2+ features: UI kit, global stores, config, types, hooks, utils, lib.            |

## Dependency direction

- `app → features → services`; every layer may use `shared`.
- `shared` may use `services`, but must not import from `features`. If `shared` needs something a feature owns, move that piece into `shared`. (A few legacy imports break this — don't add more.)
- `services` must not import from `features`, and contains no React code.
- A feature must not reach into another feature's internals. Use another feature only through its `index.ts` barrel; if you need more than the barrel offers, promote the code to `shared` (UI/state) or `services` (HTTP).
  - One deliberate exception: `features/editor`, the shared Tiptap editor, has no barrel and is deep-imported by `admin`, `message` and `post` (`components/organisms/editor-root`, `hooks/use-app-editor`, `preset/post-editor`). Importing it that way is allowed; don't create other exceptions.
- Import across folders with the `@/` alias (`@/*` → `src/*`). Relative imports only within the same feature.

## Feature modules

- Standard folders: `components/{atoms,molecules,organisms,pages}/`, `hooks/` (may split into `queries/` and `mutations/`), `stores/`, `types/`, `schemas/`, `config/`, `utils/`. Create only the folders you fill — no empty folders or placeholder files.
- `index.ts` exports only what other layers render (usually the page component). Never export hooks, stores or types from a barrel.
- Keep logic out of components: data access in `hooks/`, pure helpers in `utils/`, constants and options in `config/`, validation in `schemas/`.
- Code that a second feature starts needing moves to `shared/` or `services/` — don't copy it.

## Routing & access control

- A `page.tsx` is a thin shell that renders the feature's page component (client-only features via `next/dynamic` with `ssr: false`).
- Route groups express **who may access** a page: `(auth)` guests only, `(user)` signed-in users, `(admin)` admins. Nested groups only share a layout.
- Access is enforced in one place, `src/proxy.ts`, from the lists in `src/shared/config/routes.ts`. Every new route needs a `ROUTES` entry **and** must be covered by the matching access list (`GUEST_ONLY_PATHS`, `USER_PATHS`, or an existing prefix such as admin/setting). An unlisted route is not protected.
- Never duplicate redirect/permission logic inside pages or layouts.
- Never hardcode paths — use `ROUTES`.
- Read dynamic segments and query params inside the feature with `useParams` / `useSearchParams`, not via page props.
