---
name: create-feat
description: Use when scaffolding a brand-new feature, screen, module, or domain area in this repo end-to-end — creating its src/features/<name>/ folder, wiring its route under src/app/ and src/shared/config/routes.ts, and adding its src/services/<name>/ API layer. Triggers on requests such as "create a new feature", "add a bookmarks page", "scaffold a notifications module", "set up a new screen or route", or "add a new domain area" to this Next.js feature-module codebase.
allowed-tools: [Read, Glob, Grep, Write, Edit, Bash(yarn typecheck), Bash(yarn lint), Bash(yarn check)]
---

# Create Feature Skill

Use this skill whenever you scaffold a new feature module in this repository, from a name or short description.

The goal is a complete, wired starter kit — every standard file present with real (placeholder) content, ready to run and then trim down or fill in with real business logic:

- `/create-feat` always scaffolds the **full standard structure** for a new feature: `components/{atoms,molecules,organisms,pages}/`, `hooks/`, `stores/`, `types/`, `schemas/`, `config/`, `utils/` under `src/features/<name>/`, plus a dedicated `src/services/<name>/` API domain — every folder gets at least one real file, none left empty
- the query/mutation hooks are wired to real service functions that call a clearly **temporary, guessed endpoint** (e.g. `/<name>`) — runnable immediately, with the endpoint/fields meant to be swapped for the real ones later
- routes are thin client shells in `src/app/` that `dynamic()`-import the feature's page component with `ssr: false`
- route access is enforced centrally in `src/proxy.ts` via `ROUTES` / `GUEST_ONLY_PATHS` / `USER_PATHS` / `ROUTES.ADMIN.PREFIX` in `src/shared/config/routes.ts` — a route that isn't registered there isn't gated, even though the page exists
- server state is fetched through TanStack Query hooks in `hooks/`, which call functions in `src/services/<name>/` — never fetched ad hoc inside components
- a feature's `index.ts` barrel exports only the components other layers consume — never hooks, types, or stores

This intentionally diverges from how most existing features in this repo look (they stay lean — see `CLAUDE.md`): the scaffold starts full so there's a complete, working reference to edit down, not an empty shell to build up from scratch.

## Invocation

Accepts a feature name or short description (e.g. `/create-feat bookmark`, `/create-feat "a bookmarks page where users save posts"`). If no argument is given, ask for a feature name and a one-sentence description before doing anything else.

Otherwise default to reasonable inference and the full scaffold below without stopping to ask. Ask a single short clarifying question **only** when one of these can't be inferred from the description, because guessing wrong is expensive to unwind:

- which route group / access boundary the feature belongs to (user / admin / auth)
- any concrete field/entity names the description already implies (use them for the placeholder response shape instead of the generic `id`/`name` default)

## Required rules

### 1. Always scaffold the full standard structure

Every new feature gets the complete folder set: `components/atoms/`, `components/molecules/`, `components/organisms/`, `components/pages/`, `hooks/`, `stores/`, `types/`, `schemas/`, `config/`, `utils/`, plus its own `src/services/<name>/`. Every folder must contain at least one real placeholder file wired into the rest of the feature — never an empty folder, and never a file with no content/exports. See Preferred patterns for the exact template for each.

### 2. Server state goes through TanStack Query, never ad hoc effects

Every server-fetched value is a `useQuery`/`useMutation` hook in `hooks/`, calling a function from `src/services/<name>/`. Do not fetch inside a `useEffect` + `useState` pair in the page component.

### 3. Every feature gets its own `src/services/<name>/` domain

Scaffold a dedicated `src/services/<name>/<name>-api.ts` + `src/services/<name>/<name>.key.ts` as part of every feature — don't skip it and don't search for a domain to reuse before scaffolding (that's the Decision guide: consolidating later, an optional cleanup step, not a gate on creating the skeleton).

### 4. Endpoints and field shapes are placeholders — say so explicitly

The api functions call a simple guessed path (`/<name>`) and the response type uses a minimal generic shape (`id`, `name`) unless the description already gives real field names. After scaffolding, tell the user which endpoint paths and fields are placeholders that need to be swapped for the real backend contract.

### 5. Every route needs a `ROUTES` entry; every new top-level user route needs `USER_PATHS`

Adding a `page.tsx` is not enough. It must also get an entry in `ROUTES` in `src/shared/config/routes.ts`, and if it is a **new top-level route under `(user)/`**, it must be added to `USER_PATHS` in the same file or `src/proxy.ts` will never gate it. A route nested under an already-covered prefix (`/setting/*`, `/admin/*`) only needs its entry inside that nested `ROUTES` object.

### 6. The `index.ts` barrel exports components only

`src/features/<name>/index.ts` exports only what other layers actually import — normally just the page component. Never export hooks, types, or stores from the barrel.

## Decision guide: route group (access boundary)

Route groups express **access**, not feature ownership:

- `(auth)` — guest-only pages (login, signup, forgot-password); logged-in users are redirected away
- `(user)` — logged-in regular-user pages; shares a layout with Sidebar/Header bootstrap
- `(admin)/admin/` — admin-only pages; shares its own layout with AdminSidebar bootstrap
- nested groups like `(user)/(home)` exist only to share a sub-layout, not to express a different access rule than `(user)`

If the description clearly says "admin", "before login", etc., use that group directly. Otherwise default to `(user)`. If it's genuinely unclear (e.g. could plausibly be admin-only or everyone), ask before creating any files — misclassifying this is a real security gap, not just a style nit.

## Implementation workflow

1. Resolve the feature name and scope from the invocation argument (or ask, per Invocation above): derive the kebab-case feature name (e.g. `bookmark`), the PascalCase component name (`BookmarkFeature`), and a one-line description of what it does.
2. Decide the route group / access boundary using the decision guide above. State the assumption if inferred; ask if genuinely ambiguous.
3. Create `src/services/<name>/<name>-api.ts` (placeholder response interface + `apiGet`/`apiPost` functions on a guessed `/<name>` endpoint) and `src/services/<name>/<name>.key.ts` (query key factory).
4. Create `src/features/<name>/types/<name>.ts`, re-exporting the response type from the service file.
5. Create `src/features/<name>/hooks/use-<name>.ts` (query hook) and `src/features/<name>/hooks/use-<name>-mutations.ts` (mutation hook), both calling the service functions from step 3.
6. Create the component chain: `components/atoms/<name>-badge.tsx` → `components/molecules/<name>-item.tsx` (uses the atom) → `components/organisms/<name>-list.tsx` (uses the molecule) → `components/pages/<name>-feature.tsx` (uses the organism, calls the query hook, handles the loading state).
7. Create `src/features/<name>/stores/<name>-store.ts`, `src/features/<name>/schemas/<name>-schema.ts`, `src/features/<name>/config/<name>-options.ts`, and `src/features/<name>/utils/<name>-utils.ts` — each a small, self-consistent placeholder (see Preferred patterns), not an empty file.
8. Create `src/features/<name>/index.ts`, exporting only the page component.
9. Wire the route: create `src/app/<route-group>/<segment>/page.tsx` as a thin client shell that `dynamic()`-imports the feature's page component with `ssr: false`.
10. Register the route in `src/shared/config/routes.ts` per Required rule 5 — do not skip the `USER_PATHS` addition for a new top-level user route.
11. Verify: run `yarn typecheck` and `yarn lint` (or `yarn check` to auto-fix), fix anything flagged, then confirm every item in the Review checklist below. Tell the user which endpoint(s) and field names are placeholders per Required rule 4.

## Decision guide: consolidating with an existing service domain (optional cleanup)

The scaffold always creates a fresh `src/services/<name>/` per Required rule 3. Afterward — not as part of scaffolding — if `Glob src/services/*` shows an existing domain (`admin`, `auth`, `message`, `notifications`, `online`, `posts`, `profile`, `search`, `suggestions`, ...) already covers the exact same backend resource, mention it to the user and offer to merge the new functions into that domain's files instead of keeping a duplicate. The key file name is the **singular** domain noun regardless of the folder's name (`posts/post.key.ts`, `notifications/notification.key.ts`).

## Preferred patterns

Worked example for a `bookmark` feature — apply the same shape for any `<name>`.

### Route shell (`src/app/(user)/bookmark/page.tsx`)

```tsx
"use client";
import dynamic from "next/dynamic";

const BookmarkFeature = dynamic(() => import("@/features/bookmark/components/pages/bookmark-feature"), {
  ssr: false,
});

export default function BookmarkPage() {
  return <BookmarkFeature />;
}
```

### API function + key factory (`services/bookmark/bookmark-api.ts` + `bookmark.key.ts`)

```ts
import { apiGet, apiPost } from "@/services/core/api-service";
import type { ApiResponse } from "@/shared/types/api-response";

export interface BookmarkResponse {
  id: string;
  name: string;
}

export const getBookmarks = async (): Promise<ApiResponse<BookmarkResponse[]> | null> =>
  apiGet<BookmarkResponse[]>("/bookmarks");

export const createBookmark = async (
  data: Partial<BookmarkResponse>,
): Promise<ApiResponse<BookmarkResponse> | null> => apiPost<BookmarkResponse>("/bookmarks", data);
```

```ts
export const bookmarkKeys = {
  all: ["bookmarks"] as const,
  detail: (id: string) => ["bookmarks", "detail", id] as const,
} as const;
```

`/bookmarks` here is a placeholder endpoint — swap it for the real backend path once known.

### Types (`features/bookmark/types/bookmark.ts`)

```ts
export type { BookmarkResponse as Bookmark } from "@/services/bookmark/bookmark-api";
```

### Query hook (`hooks/use-bookmark.ts`)

```ts
"use client";
import { useQuery } from "@tanstack/react-query";
import { getBookmarks } from "@/services/bookmark/bookmark-api";
import { bookmarkKeys } from "@/services/bookmark/bookmark.key";

export function useBookmarks() {
  return useQuery({
    queryKey: bookmarkKeys.all,
    queryFn: () => getBookmarks(),
  });
}
```

### Mutation hook (`hooks/use-bookmark-mutations.ts`)

```ts
"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBookmark } from "@/services/bookmark/bookmark-api";
import { bookmarkKeys } from "@/services/bookmark/bookmark.key";

export function useCreateBookmark() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBookmark,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookmarkKeys.all });
    },
  });
}
```

### Atom (`components/atoms/bookmark-badge.tsx`)

```tsx
"use client";
import { cn } from "@/shared/lib/utils";

interface BookmarkBadgeProps {
  label: string;
  className?: string;
}

export function BookmarkBadge({ label, className }: BookmarkBadgeProps) {
  return (
    <span className={cn("rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground", className)}>
      {label}
    </span>
  );
}
```

### Molecule (`components/molecules/bookmark-item.tsx`)

```tsx
"use client";
import { BookmarkBadge } from "../atoms/bookmark-badge";
import type { Bookmark } from "../../types/bookmark";

interface BookmarkItemProps {
  bookmark: Bookmark;
}

export function BookmarkItem({ bookmark }: BookmarkItemProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
      <span className="text-sm font-medium">{bookmark.name}</span>
      <BookmarkBadge label={bookmark.id} />
    </div>
  );
}
```

### Organism (`components/organisms/bookmark-list.tsx`)

```tsx
"use client";
import { BookmarkItem } from "../molecules/bookmark-item";
import type { Bookmark } from "../../types/bookmark";

interface BookmarkListProps {
  bookmarks: Bookmark[];
}

export function BookmarkList({ bookmarks }: BookmarkListProps) {
  if (bookmarks.length === 0) {
    return <p className="text-sm text-muted-foreground">No bookmarks yet.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {bookmarks.map((bookmark) => (
        <BookmarkItem key={bookmark.id} bookmark={bookmark} />
      ))}
    </div>
  );
}
```

### Page component (`components/pages/bookmark-feature.tsx`)

```tsx
"use client";
import { Spinner } from "@/shared/components/ui/spinner";
import { useBookmarks } from "../../hooks/use-bookmark";
import { BookmarkList } from "../organisms/bookmark-list";

export default function BookmarkFeature() {
  const { data, isPending } = useBookmarks();

  if (isPending) {
    return (
      <div className="flex grow items-center justify-center bg-background">
        <Spinner className="size-8" />
      </div>
    );
  }

  return (
    <div className="flex-grow bg-background transition overflow-auto scrollable-div">
      <div className="lg:max-w-200 mx-auto p-4">
        <BookmarkList bookmarks={data?.data ?? []} />
      </div>
    </div>
  );
}
```

### Barrel (`features/bookmark/index.ts`)

```ts
export { default as BookmarkFeature } from "./components/pages/bookmark-feature";
```

### Store (`stores/bookmark-store.ts`)

```ts
import { create } from "zustand";

interface BookmarkStoreState {
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
}

export const useBookmarkStore = create<BookmarkStoreState>()((set) => ({
  selectedId: null,
  setSelectedId: (id) => set({ selectedId: id }),
}));
```

### Schema (`schemas/bookmark-schema.ts`)

```ts
import { z } from "zod";

export const bookmarkSchema = z.object({
  name: z.string().min(1, "Name is required"),
});

export type BookmarkFormData = z.infer<typeof bookmarkSchema>;
```

Wire with `zodResolver(bookmarkSchema)` from `react-hook-form` when the feature has a real form.

### Config (`config/bookmark-options.ts`)

```ts
export const BOOKMARK_SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
] as const;
```

### Utils (`utils/bookmark-utils.ts`)

```ts
import type { Bookmark } from "../types/bookmark";

export function sortBookmarksByName(bookmarks: Bookmark[]): Bookmark[] {
  return [...bookmarks].sort((a, b) => a.name.localeCompare(b.name));
}
```

## Anti-patterns to remove

- Ad hoc `useEffect` + `useState` data fetching instead of a TanStack Query hook (seen in `src/features/post/components/pages/post-feature.tsx` — do not replicate for new features)
- An empty folder, or a folder with a file that has no real exports — every folder in the standard structure needs a genuine placeholder wired into the rest of the feature (this repo's `src/features/explore/` used to have exactly this bug — empty `components/`, `hooks/`, `types/`, `utils/` — before it was scaffolded properly)
- Typo'd/malformed folder names, e.g. leading-space folder names — a real bug this repo had (`src/features/explore/" pages"`, `" config"`), not a pattern to imitate
- A new top-level user route left out of `ROUTES`/`USER_PATHS` in `src/shared/config/routes.ts` (this repo's `/explore` route used to have exactly this bug — the page existed but `src/proxy.ts` never gated it)
- Presenting a guessed endpoint or field name as if it were confirmed — always flag placeholders explicitly per Required rule 4
- Hardcoded path strings instead of `ROUTES.X`
- Deep relative imports reaching into another feature's internals instead of going through `shared/` or `services/`
- Barrel (`index.ts`) exporting hooks, types, or stores — it should only export components actually consumed by other layers
- `Promise<unknown>` or untyped API responses instead of `ApiResponse<T>`
- Calling axios directly instead of `apiGet`/`apiPost`/... from `services/core/api-service`
- Passing a dynamic segment or query param as a Next.js page prop instead of reading it inside the feature component via `useParams()`/`useSearchParams()`

## Review checklist

Before finishing, verify:

- every standard folder exists with a real, wired placeholder file — `components/{atoms,molecules,organisms,pages}`, `hooks`, `stores`, `types`, `schemas`, `config`, `utils`, plus `src/services/<name>/`
- the query and mutation hooks call real service functions, which call a clearly placeholder endpoint (`/<name>`)
- `index.ts` barrel exports only components other layers import (no hooks/types/stores)
- `page.tsx` is a thin client shell that `dynamic()`-imports the feature's page component with `ssr: false`
- route entry added to `ROUTES` in `src/shared/config/routes.ts`
- if it's a new top-level user route, it's also added to `USER_PATHS` (or confirmed to fall under an already-gated prefix)
- server data is fetched via a TanStack Query hook in `hooks/`, not `useEffect`+`useState`
- query keys are defined in `<name>.key.ts`, not inline
- no hardcoded path strings; no deep relative imports crossing feature boundaries
- `yarn typecheck` and `yarn lint` pass
- the placeholder endpoint(s) and field names were called out to the user as things to replace with the real backend contract

## Notes for this repository

- `src/features/profile/` and `src/features/post/` are references for what a real, matured feature looks like once trimmed down from this scaffold (they don't have every folder — see `CLAUDE.md`)
- `src/shared/config/routes.ts` and `src/proxy.ts` are the two files that together enforce route access — always check both when adding a route
- `src/services/profile/profile-api.ts` + `profile.key.ts` is a clean reference for the api-function + key-factory pair
- `src/features/explore/` was scaffolded with this skill (see Anti-patterns for the bugs it used to have: empty folders, leading-space folder names, an unregistered route) — check it for what a minimal single-page feature currently looks like, though it predates the full-skeleton default and may not have every folder from this version of the skill
- `CLAUDE.md` at the repo root is the canonical source for the dependency-direction and layer-responsibility rules this skill encodes
