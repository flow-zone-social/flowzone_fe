# Git workflow rules

- Work on a branch, never directly on `main`: `feat/<name>`, `fix/<name>`, `refactor/<name>`, `chore/<name>`. Changes reach `main` through a pull request.
- Commit messages follow Conventional Commits: `type(scope): subject`.
  - Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `revert`.
  - Subject not in upper case, at most 72 characters.
  - `commitlint.config.js` defines this but no git hook enforces it — follow it manually.
- Before committing: format the changed files (`npx prettier --write <files>`, `npx eslint --fix <files>`), then `yarn typecheck` and `yarn lint`; add `yarn build` when routing, config or dependencies changed. CI runs lint, type check and build on every PR to `main`.
- Commit `package.json` and `yarn.lock` together.
- Never commit `.env*` files or secrets. `NEXT_PUBLIC_*` variables are shipped to the browser, so never put secrets in them.
