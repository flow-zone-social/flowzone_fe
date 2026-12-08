---
name: create-feat
description: Use when a new feature, screen, page or module has to be added to this Next.js app and its route, feature folder and API service don't exist yet — e.g. "tạo tính năng mới", "thêm trang/màn hình X", "tạo feat Y", "scaffold module Z", "add a new page".
---

# Create a feature

## Overview

A feature works only when three layers exist **and** are wired together:

```
src/app/(<group>)/<segment>/page.tsx      route shell
src/features/<name>/                      UI, hooks, schemas, types
src/services/<name>/                      HTTP calls + query keys
src/shared/config/routes.ts               ROUTES entry + access list (else src/proxy.ts won't protect it)
```

Create only the files this feature actually uses. No empty folders, no placeholder files for capabilities nobody asked for.

## 1. Collect inputs

Infer what you can. Ask the user **once**, in a single message, only about what you can't infer.

| Input                      | Default when not given                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Feature name               | kebab-case English noun from the description ("ngân sách" → `budget`)                                               |
| Vietnamese title           | taken from the description                                                                                          |
| Access                     | `(user)`. **Ask** if it could be admin-only or guest-only.                                                          |
| Backend endpoints & fields | guessed `/<name>s` with `{ id, name, createdAt }`, reported as **placeholders**                                     |
| Capabilities               | list view only; add create form, detail page, infinite list or shared UI state only if the description implies them |

Before creating `src/services/<name>/`, run `Glob src/services/*`. If a domain already serves the same backend resource, add the functions there instead of creating a new folder.

## 2. Choose the files

| When                                  | Files (relative to the layer roots above)                                                                                                                                                                                                                           |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Always                                | `services/<name>/<name>-api.ts`, `services/<name>/<name>.key.ts`, `types/<name>.ts`, `hooks/use-<name>s.ts`, `molecules/<name>-item.tsx`, `organisms/<name>-list.tsx`, `pages/<name>-feature.tsx`, `index.ts`, `app/(<group>)/<segment>/page.tsx`, edit `routes.ts` |
| Create / edit form                    | `schemas/<name>-schema.ts`, `hooks/use-<name>-mutations.ts`, `hooks/use-<name>-form.ts`, `organisms/<name>-form.tsx`                                                                                                                                                |
| Detail page                           | detail fn + `detail` key in the service, `hooks/use-<name>-detail.ts`, `pages/<name>-detail-feature.tsx`, `app/(<group>)/<segment>/[id]/page.tsx`, `ROUTES.<NAME>_DETAIL(id)`                                                                                       |
| Long / paginated list                 | `useInfiniteQuery` in the list hook + `Virtuoso` list (CLAUDE.md patterns 4 and 8) instead of the plain list                                                                                                                                                        |
| UI state shared by several components | `stores/<name>-store.ts` (state used by one component stays in `useState`)                                                                                                                                                                                          |
| Constants / options                   | `config/<name>-options.ts`                                                                                                                                                                                                                                          |
| Pure helpers                          | `utils/<name>-utils.ts`                                                                                                                                                                                                                                             |
| Navigation entry requested            | user: `shared/components/organisms/sidebar.tsx` (desktop **and** mobile menus) · admin: `shared/config/admin-nav-route.tsx` · setting: `shared/config/setting-nav-route.tsx`                                                                                        |

Access → route group and gate:

| Access     | Page path                          | `routes.ts`                                           |
| ---------- | ---------------------------------- | ----------------------------------------------------- |
| user       | `src/app/(user)/<segment>/`        | add to `ROUTES` **and** `USER_PATHS`                  |
| admin      | `src/app/(admin)/admin/<segment>/` | add inside `ROUTES.ADMIN` (covered by `ADMIN.PREFIX`) |
| guest-only | `src/app/(auth)/<segment>/`        | add to `ROUTES` **and** `GUEST_ONLY_PATHS`            |

## 3. Write the files

Order: services → types → hooks → schema + form hook → components (atoms → pages) → `index.ts` → `page.tsx` → `routes.ts` → navigation.

Copy the shapes in **templates.md** (worked example `budget`), renaming every `budget`/`Budget`/`BUDGET`. All UI text in Vietnamese.

## 4. Verify

1. `npx prettier --write <files>` and `npx eslint --fix <files>` on the files you created or edited — not `yarn check`, which reformats unrelated files.
2. `yarn typecheck` and `yarn lint` — the new files must have zero errors. Errors in files you didn't touch: report them, don't fix them.
3. Re-read the checklist in Common mistakes against what you wrote.

## 5. Report

Tell the user, in this order:

1. Tree of the files created or edited.
2. Route path and the access list it was added to.
3. **Placeholders to replace**: every guessed endpoint path and response/request field.
4. Assumptions you made (access group, capabilities left out).

## Common mistakes

| Mistake                                                     | Correct                                                                                                                                          |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `page.tsx` added, route missing from `ROUTES` / access list | Page is reachable without the right session — always edit `routes.ts`                                                                            |
| `onSuccess` invalidates without checking the response       | API wrappers never throw: guard with `if (resp?.data)`; for `ApiResponse<null>` endpoints (delete, status change) check a 2xx `resp?.statusCode` |
| Error state read from `query.isError`                       | Never set by API errors — derive from the response                                                                                               |
| Inline query-key arrays                                     | Only `<name>Keys` from `<name>.key.ts`                                                                                                           |
| Barrel exports hooks / types / stores                       | `index.ts` exports the page component only                                                                                                       |
| Route params passed as page props                           | Read with `useParams` / `useSearchParams` inside the feature                                                                                     |
| Hardcoded `"/budget"` in components or nav                  | `ROUTES.BUDGET`                                                                                                                                  |
| Dialog-open state put in a Zustand store                    | `useState` unless another component needs it                                                                                                     |
| Guessed endpoints presented as real                         | Always list placeholders in the report                                                                                                           |
