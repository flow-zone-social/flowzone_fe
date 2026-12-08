# Data & state rules

## HTTP layer

- All HTTP goes through `apiGet / apiPost / apiPut / apiPatch / apiDelete` from `@/services/core/api-service`. Never import `axios` outside `src/services/core/`. Base URL, bearer token, token refresh and the session-expired event are handled there — don't reimplement them.
- API functions live in `src/services/<domain>/<domain>-api.ts` and return `Promise<ApiResponse<T> | null>` with a concrete `T`. No `Promise<unknown>` or `any` for known shapes.
- Reuse an existing `src/services/<domain>/` folder before creating a new one.
- The wrappers **never throw**. On failure they resolve to the backend's error body (`{ statusCode, message }`) or `null`. Therefore:
  - don't wrap them in `try/catch`;
  - treat a response as successful when `resp?.data` is present for endpoints that return data, or when `resp?.statusCode` is 2xx for endpoints typed `ApiResponse<null>` (their success body has `data: null`);
  - in `useMutation`, `onSuccess` also runs for failed requests — check the response before touching the cache or showing a success toast;
  - in `useQuery`, `isError` is not set by API errors — derive error state from the response.
- Show the backend's `message` to the user when present, otherwise a Vietnamese fallback.

## Server state — TanStack Query

- Every server read is a `useQuery` / `useInfiniteQuery` hook and every write a `useMutation` hook, in `features/<x>/hooks/` (or `shared/hooks/` when 2+ features use it). No `useEffect` + `useState` fetching, no API calls inside components.
- Query keys come only from the domain's factory `src/services/<domain>/<name>.key.ts` — `as const` tuples prefixed with the domain. No inline key arrays.
- After a mutation, invalidate the narrowest affected keys, or `setQueryData` for instant UI and then invalidate.
- Paginated lists use `useInfiniteQuery`; `getNextPageParam` must tolerate a `null` page.
- Use the shared client from `@/shared/lib/query-client`; override its defaults per query only with a reason.

## Client state — Zustand

- Zustand holds client/UI state and cross-cutting session state (current user, theme, popups, connections). Never mirror request/response data into a store — the only exception is realtime collections mutated by WebSocket events and optimistic sends.
- A store used by one feature lives in `features/<x>/stores/`; by 2+ features in `shared/stores/`.
- State used by a single component stays in `useState`.
- Select only the slice a component needs to avoid unnecessary re-renders.

## Realtime (STOMP)

- Use the single shared client from `shared/stores/websocket-store`; never create another `Client`.
- Register subscriptions through its `onConnect` handler so they are recreated after every reconnect, and also subscribe right away when `client.connected` is already true — the `(user)` layout connects before widgets mount, and `onConnect` only fires on (re)connect. Unsubscribe on cleanup.
