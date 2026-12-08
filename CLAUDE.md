# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Flowzone — web client for a social network with a personal-finance module. Talks to a separate Spring Boot backend over REST (axios) and STOMP WebSocket. All user-facing text is Vietnamese.

> **Next.js 16 is not the Next.js in your training data.** Before writing Next-specific code, read the relevant guide in `node_modules/next/dist/docs/` and heed deprecation notices. Middleware is now **Proxy** (`src/proxy.ts`) — never create `middleware.ts`.

## Tech stack

Versions are the ones resolved in `yarn.lock`. Runtime: Node 24 (CI), yarn 1.22.22.

| Area               | Packages                                                                                                                                                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework          | `next` 16.2.6 (App Router, Turbopack) · `react` / `react-dom` 19.2.4 · `typescript` 5.9.3 (strict)                                                                                                                                                |
| Server state & API | `@tanstack/react-query` 5.101.0 (+ devtools) · `axios` 1.18.1 · `jwt-decode` 4.0.0                                                                                                                                                                |
| Client state       | `zustand` 5.0.14                                                                                                                                                                                                                                  |
| Realtime           | `@stomp/stompjs` 7.3.0                                                                                                                                                                                                                            |
| Forms              | `react-hook-form` 7.80.0 · `zod` 4.4.3 · `@hookform/resolvers` 5.4.0                                                                                                                                                                              |
| Styling            | `tailwindcss` 4.3.1 (`@tailwindcss/postcss`, `tw-animate-css` 1.4.0) · `class-variance-authority` 0.7.1 · `clsx` 2.1.1 · `tailwind-merge` 3.6.0 · `next-themes` 0.4.6 · `sass` 1.101.0                                                            |
| UI kit             | shadcn/ui (style `new-york`, base `zinc`) on `radix-ui` 1.6.0 and `@base-ui/react` 1.6.0 · `lucide-react` 1.21.0 · `sonner` 2.0.7 · `cmdk` 1.1.1 · `vaul` 1.1.2 · `input-otp` 1.4.2 · `react-day-picker` 10.0.1 · `react-resizable-panels` 4.11.2 |
| Rich text          | `@tiptap/*` 3.28.0 (`extension-mention` 3.31.3) · `dompurify` 3.4.11                                                                                                                                                                              |
| Lists & media      | `react-virtuoso` 4.18.10 · `embla-carousel-react` 8.6.0 · `yet-another-react-lightbox` 3.32.0 · `react-easy-crop` 5.5.7 · `recharts` 3.8.1 (admin charts) · `date-fns` 4.4.0                                                                      |
| Tooling            | `eslint` 9.39.4 + `eslint-config-next` 16.2.6 + `eslint-config-prettier` 10.1.8 · `prettier` 3.9.4 · `@commitlint/cli` 21.0.2 · `lint-staged` 17.0.8                                                                                              |

Declared but not imported anywhere in `src/` yet: `maplibre-gl` 6.10.0, `react-map-gl` 8.1.3, `emoji-picker-react` 4.19.1, `@tippyjs/react` 4.2.6, `immer` 11.1.8, `tiptap-extension` 1.0.1-alpha.0. `@tanstack/eslint-plugin-query` is installed but not enabled in `eslint.config.mjs`.

## Commands

```bash
yarn dev          # dev server (Turbopack), http://localhost:3000
yarn build        # production build
yarn start        # serve the production build
yarn check        # prettier --write + eslint --fix on ./src
yarn lint         # eslint ./src
yarn typecheck    # tsc --noEmit
yarn analyze      # next experimental-analyze — Turbopack bundle analyzer UI on :4000 (no build output)
```

- Package manager is **yarn 1** only; ignore the stray `pnpm-workspace.yaml`.
- `yarn check` rewrites every file under `src/`, and about 80 of them aren't Prettier-clean yet. Format only the files you changed (`npx prettier --write <files>`, `npx eslint --fix <files>`).
- No test runner is configured. Verify with `yarn typecheck` and `yarn lint`, plus `yarn build` when touching routing, config or dependencies.
- Environment variables are `NEXT_PUBLIC_*` in `.env` (API domain/version, WebSocket host/protocol, app URL/name, Google client ID).

## Structure

```
src/
├── proxy.ts                 Route gate (Next 16 Proxy): reads auth cookies + JWT role, redirects by access lists
├── app/                     Routing only — page/layout shells, no business logic
│   ├── layout.tsx           Root layout: font, metadata, <Providers> (QueryClient, theme, toaster)
│   ├── (auth)/              Guest-only pages (logged-in users are redirected away)
│   ├── (user)/              Signed-in user pages; layout renders Sidebar/Header, loads the owner profile,
│   │                        opens the WebSocket, shows the session-expired dialog
│   └── (admin)/             Admin-only; layout.tsx renders AdminSidebar
│       └── admin/           Admin pages (URL prefix /admin)
├── features/<name>/         One self-contained domain module per product feature
│   ├── components/
│   │   ├── atoms/           Smallest presentational pieces — no data access
│   │   ├── molecules/       Compose atoms; local UI state only
│   │   ├── organisms/       Page sections; may call hooks
│   │   └── pages/           Feature entry component rendered by the route shell
│   ├── hooks/               TanStack Query query/mutation hooks, form hooks, feature logic
│   │                        (may split into queries/ and mutations/)
│   ├── stores/              Zustand stores for this feature's UI state
│   ├── schemas/             Zod schemas + inferred form types
│   ├── types/               Feature types (often re-exported from the service)
│   ├── config/              Constants, options, nav definitions
│   ├── utils/               Pure helper functions
│   └── index.ts             Barrel — exports only components other layers render
├── services/
│   ├── core/                axios instance (base URL, bearer token, refresh, auth:expired event),
│   │                        api-service (non-throwing apiGet/apiPost/…), token-manager
│   └── <domain>/            One folder per backend domain: <domain>-api.ts (HTTP calls)
│                            + <name>.key.ts (TanStack Query key factory)
├── shared/                  Code used by 2+ features
│   ├── components/
│   │   ├── ui/              shadcn primitives (generated — wrap, don't edit per feature)
│   │   ├── atoms/ molecules/ organisms/   Shared building blocks and app chrome (sidebar, header, dialogs…)
│   │   ├── skeletons/       Shared loading placeholders
│   │   └── providers.tsx    Client providers mounted by the root layout
│   ├── config/              routes.ts (ROUTES + GUEST_ONLY_PATHS / USER_PATHS), nav routes, global constants
│   ├── hooks/               Cross-feature hooks
│   ├── lib/                 query-client factory, cn()
│   ├── stores/              Global Zustand stores (current user, WebSocket client, chat, theme, popups…)
│   ├── types/               Shared types, incl. ApiResponse<T> / InfinityResponse<T>
│   └── schema/ utils/       Shared Zod schemas and helpers
└── styles/                  globals.css — Tailwind v4 setup and theme tokens (light/dark)
```

## Common patterns

Real code from the repo, trimmed. Follow these shapes for new work.

### 1. Route shell + feature barrel

```tsx
// src/app/(user)/finance/page.tsx
"use client";
import dynamic from "next/dynamic";

const FinanceFeature = dynamic(
  () => import("@/features/finance/components/pages/finance-feature"),
  {
    ssr: false,
  },
);

export default function FinancePage() {
  return <FinanceFeature />;
}

// src/features/finance/index.ts — export components only
export { default as FinanceFeature } from "./components/pages/finance-feature";
```

Then register the path in `ROUTES` and the right access list (`USER_PATHS` here) in `src/shared/config/routes.ts`.

### 2. Service: API functions + query-key factory

```ts
// src/services/finance/finance-api.ts
import { apiGet, apiPost } from "@/services/core/api-service";
import type { ApiResponse } from "@/shared/types/api-response";

export const getFinTransactions = async (
  params: FinTransactionListParams,
): Promise<ApiResponse<FinPageResponse<FinTransactionResponse>> | null> =>
  apiGet<FinPageResponse<FinTransactionResponse>>("/fin/transactions", { params });

export const createFinTransaction = async (
  data: FinTransactionRequest,
): Promise<ApiResponse<FinTransactionResponse> | null> =>
  apiPost<FinTransactionResponse>("/fin/transactions", data);

// src/services/finance/finance.key.ts
export const financeKeys = {
  all: ["finance"] as const,
  transactions: () => ["finance", "transactions"] as const,
  categories: () => ["finance", "categories"] as const,
} as const;
```

`ApiResponse<T>` is `{ statusCode?, message?, data? }`. The wrappers never throw: errors resolve to the backend error body or `null`.

### 3. Query hook

```ts
// src/features/finance/hooks/use-finance-catalog.ts
"use client";
export function useFinCategories() {
  return useQuery({
    queryKey: financeKeys.categories(),
    queryFn: () => getFinCategories(),
    select: (resp) => resp?.data ?? [],
  });
}
```

### 4. Infinite list hook

```ts
// src/features/finance/hooks/use-finance-transactions.ts
export function useFinanceTransactions() {
  const query = useInfiniteQuery({
    queryKey: financeKeys.transactions(),
    queryFn: ({ pageParam }) => getFinTransactions({ page: pageParam, size: FIN_PAGE_SIZE }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _all, lastPageParam) =>
      lastPage?.data?.hasMore ? lastPageParam + 1 : undefined,
  });

  const transactions = useMemo(
    () => query.data?.pages.flatMap((page) => page?.data?.items ?? []) ?? [],
    [query.data],
  );
  const firstPage = query.data?.pages[0];

  return {
    transactions,
    isPending: query.isPending,
    // API errors don't set isError — derive it from the response
    isError: Boolean(firstPage === null || (firstPage && firstPage.statusCode !== 200)),
    isFetchingMore: query.isFetchingNextPage,
    fetchMore: () => {
      if (query.hasNextPage && !query.isFetchingNextPage) query.fetchNextPage();
    },
  };
}
```

Cursor-based endpoints return `InfinityResponse<T>` (`items`, `nextCursor`, `hasMore`) from `shared/types/api-response.ts` instead of page/size.

### 5. Mutation hook

```ts
// src/features/finance/hooks/use-finance-mutations.ts
export function useCreateFinTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFinTransaction,
    onSuccess: (resp) => {
      // onSuccess also runs for failed requests — check the payload first
      if (resp?.data) queryClient.invalidateQueries({ queryKey: financeKeys.transactions() });
    },
  });
}
```

`if (resp?.data)` fits endpoints that return an entity. Endpoints typed `ApiResponse<null>` (deletes, status changes, OTP, password) answer `data: null` on success — check for a 2xx `resp?.statusCode` there instead (see `features/admin/hooks/mutations/use-terms-of-service-mutations.ts`).

For instant UI on a plain list (`ApiResponse<T[]>`), `setQueryData` first, then invalidate — see `prependToList` in the same file. It doesn't fit infinite lists: there, update `pages[0].data.items` in the infinite data instead.

### 6. Form: Zod schema + `use-<name>-form` hook

```ts
// src/features/finance/schemas/finance-schema.ts
export const transactionSchema = z.object({
  name: z.string().trim().min(1, "Vui lòng nhập tên giao dịch"),
  amount: z
    .string()
    .min(1, "Vui lòng nhập số tiền")
    .refine((value) => Number(value) > 0, "Số tiền phải lớn hơn 0"),
  type: z.enum(["INCOME", "EXPENSE"]),
});
export type TransactionFormValues = z.infer<typeof transactionSchema>;

// src/features/finance/hooks/use-transaction-form.ts
export function useTransactionForm(onCreated: () => void) {
  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: DEFAULT_VALUES,
  });
  const { mutateAsync } = useCreateFinTransaction();

  const submit = form.handleSubmit(async (values) => {
    const resp = await mutateAsync({ ...values, amount: Number(values.amount) });
    if (!resp?.data) {
      toast.error(getFinanceErrorMessage(resp, "Thêm giao dịch thất bại"));
      return;
    }
    toast.success("Đã thêm giao dịch");
    onCreated();
  });

  // A child dialog's form is portaled but stays inside the parent form's React tree,
  // so its submit would also submit the parent — isolateSubmit stops the propagation.
  return { form, submit: isolateSubmit(submit), isSubmitting: form.formState.isSubmitting };
}
```

`isolateSubmit` lives in `features/finance/utils/finance-utils.ts`; a second feature that needs it should move it to `shared/utils/`. The form component only renders fields and calls `submit`; uploads go through `uploadFiles` (`services/media`) before the create call.

### 7. Zustand store for UI state

```ts
// src/features/finance/stores/finance-store.ts
export const useFinanceStore = create<FinanceStoreState>()((set) => ({
  isCreateTransactionOpen: false,
  setCreateTransactionOpen: (open) => set({ isCreateTransactionOpen: open }),
}));

// consumer — select single slices
const isCreateOpen = useFinanceStore((state) => state.isCreateTransactionOpen);
```

### 8. List view: loading / error / empty / virtualized

```tsx
// src/features/finance/components/organisms/transaction-list.tsx
if (isPending || !scrollParent) return <Skeletons />;
if (isError)
  return <p className="py-10 text-center text-sm text-muted-foreground">Không tải được…</p>;
if (transactions.length === 0)
  return (
    <Empty>
      …<EmptyTitle>Chưa có giao dịch nào</EmptyTitle>…
    </Empty>
  );

return (
  <Virtuoso
    customScrollParent={scrollParent} // the (user) layout's <main id="main-scroll">
    data={transactions}
    computeItemKey={(_, t) => t.id}
    itemContent={(_, t) => <TransactionItem transaction={t} />}
    endReached={onEndReached}
  />
);
```

### 9. Realtime subscription (STOMP)

```ts
// src/features/chatbox/hooks/use-chat-bot.ts
useEffect(() => {
  const { connect, onConnect } = useWebSocketStore.getState();
  const client = connect(); // shared singleton client
  let subscription: StompSubscription | null = null;

  const subscribe = () => {
    subscription?.unsubscribe(); // reconnects re-run this — avoid duplicate subs
    subscription = client.subscribe(AI_QUEUE, (frame) => handleReply(frame.body));
  };

  if (client.connected) subscribe();
  const offConnect = onConnect(subscribe);

  return () => {
    offConnect();
    subscription?.unsubscribe();
  };
}, []);
```

## Rules

System-wide rules live in `.claude/rules/` and are loaded automatically:

| File                | Covers                                                          |
| ------------------- | --------------------------------------------------------------- |
| `architecture.md`   | layers, dependency direction, feature modules, routing & access |
| `data-and-state.md` | API layer, TanStack Query, Zustand, realtime                    |
| `ui-and-forms.md`   | components, styling, forms, text & accessibility                |
| `code-style.md`     | naming, TypeScript, imports, formatting, change scope           |
| `git-workflow.md`   | branches, commits, verification, secrets                        |

When existing code disagrees with a rule, write new code by the rule and leave unrelated legacy code alone unless asked to refactor it.

## Project memory

`.claude/memory/changes/` holds one file per recorded change set, named `YYYY-MM-DD-<branch>.md` and written by the `update-memory` skill. Read the newest few files when you need recent history or the reason behind a change. Git history has the full detail.
