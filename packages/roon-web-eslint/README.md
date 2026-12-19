# roon-web-eslint

Shared ESLint flat configuration for the monorepo.

Non-Angular workspaces consume it through their `eslint.config.mjs` and run `bun lint --no-script --type-aware`. The Angular app uses `ng lint` with `angular-eslint`.

For code style rules, see [AGENTS.md](../../AGENTS.md).

For contribution guidelines, see [CONTRIBUTING.md](../../CONTRIBUTING.md).
