# UI & forms rules

## Components

- Atomic levels inside a feature:
  - **atoms** — presentational, no data access, no feature logic;
  - **molecules** — compose atoms, local UI state only;
  - **organisms** — page sections, may call hooks;
  - **pages** — feature entry point, wires hooks to organisms.
- Before building a primitive, check `src/shared/components/ui/` (shadcn) and the shared atoms/molecules/organisms. Add new shadcn primitives with the shadcn CLI; don't hand-copy them. Don't edit `ui/` files for one feature's needs — wrap them instead.
- Default to Server Components; add `"use client"` only where hooks, event handlers or browser APIs are needed.
- Every data-driven view handles loading (skeleton or spinner), empty and error states.
- Long or unbounded lists use virtualization / infinite scrolling.

## Styling

- Tailwind v4 utilities plus the theme CSS variables in `src/styles/globals.css`. Don't hardcode colors where a token exists; everything must work in light and dark themes.
- Merge class names with `cn()`; express variants with `cva`.
- Icons from `lucide-react`; images with `next/image`.

## Forms

- Schema first: Zod schema in `schemas/`, `react-hook-form` with `zodResolver`, form types via `z.infer`. Validation messages in Vietnamese.
- Put form wiring (defaults, submit, upload, toasts) in a `use-<name>-form` hook; the component only renders.
- User feedback goes through `sonner` toasts.

## Text, accessibility & safety

- All user-facing text is Vietnamese.
- Every input has an associated label, every image an `alt`, every action is a `<button>` or link (ESLint `jsx-a11y` rules are enforced).
- Sanitize any user-supplied or rich-text HTML with DOMPurify before `dangerouslySetInnerHTML`.
