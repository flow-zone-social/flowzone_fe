# Code style rules

## Naming

| Artifact                   | Convention                 | Example                   |
| -------------------------- | -------------------------- | ------------------------- |
| Files & folders            | `kebab-case`               | `transaction-form.tsx`    |
| Hooks                      | `use-kebab-case.ts`        | `use-transaction-form.ts` |
| Components                 | `PascalCase`               | `TransactionForm`         |
| Props interfaces           | `<Component>Props`         | `TransactionFormProps`    |
| Zustand stores (new)       | `use<Name>Store`           | `useFinanceStore`         |
| Query-key factories        | `<name>Keys`               | `financeKeys`             |
| Constants                  | `SCREAMING_SNAKE_CASE`     | `FIN_PAGE_SIZE`           |
| API request/response types | `<Entity>Request/Response` | `FinProductResponse`      |

## TypeScript

- Strict mode. No `any` — use `unknown` with narrowing, generics or precise types.
- Type API contracts explicitly; derive form types from Zod with `z.infer`.
- Use `import type` for type-only imports.
- Don't silence the compiler with `as` casts or `!` when a type guard or a real fix is possible.

## Formatting & lint

- Prettier is the formatter (100 columns, double quotes, semicolons, trailing commas, LF); ESLint (`eslint-config-next`, `jsx-a11y`) is the linter. Don't fight either with manual formatting or disable comments.
- Format only the files you changed: `npx prettier --write <files>` and `npx eslint --fix <files>`. Don't run `yarn check`, `yarn format` or `yarn lint:fix` — they rewrite all of `src/`, where about 80 files aren't Prettier-clean yet; reformatting those belongs in its own commit.
- Changed code must pass `yarn lint` and `yarn typecheck` with no new errors or warnings.
- Don't leave debug `console.*` calls behind.

## Comments & scope

- Comment the _why_ (business rule, workaround, non-obvious constraint), not the _what_. Match the language of the surrounding file.
- Keep changes scoped to the task: no drive-by reformatting, renaming or refactoring of unrelated code.
- Don't add dependencies when the existing stack already covers the need; add them with `yarn add` only.
