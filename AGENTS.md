# AGENTS.md

Guidelines for agentic coding agents working in this repository.

## Project Overview

This is a **Bun monorepo** using workspaces. It contains:

- **packages/roon-web-model** - Shared TypeScript types/interfaces
- **packages/roon-web-client** - HTTP client library
- **packages/roon-web-eslint** - Shared ESLint config
- **app/roon-web-api** - Backend API (Bun + Hono)
- **app/roon-web-ng-client** - Angular frontend

**Bun version:** `1.5.0` (enforced in package.json)

---

## Build/Lint/Test Commands

### Root-Level Commands

```bash
bun install                    # Install dependencies
bun run build                  # Build all packages/apps
bun run typecheck              # Type-check all packages/apps
bun run fmt                    # Format all packages/apps
bun run fmt:check              # Check formatting without writing
bun run lint                   # Lint all packages/apps
bun run lint:fix               # Lint and auto-fix
bun run test                   # Run all tests
bun run ci                     # Full CI: install, typecheck, fmt:check, build, lint, test
bun run backend                # Start backend in dev mode
bun run frontend               # Build client and serve Angular
```

### Package-Specific Commands

Run from package directory or use `--filter`:

```bash
bun run --filter @nihilux/roon-web-api test
bun run --filter @nihilux/roon-web-client lint
```

### Running a Single Test

**Bun test (API and client packages):**

From the repository root:

```bash
bun run --filter @nihilux/roon-web-api test
bun run --filter @nihilux/roon-web-client test
```

From a package directory (`app/roon-web-api` or `packages/roon-web-client`), tests run through the per-package Bun test config:

```bash
# Run specific test file
bun --config=./bunfig.test.toml test path/to/specific.test.ts

# Run tests matching pattern
bun --config=./bunfig.test.toml test -t "test name pattern"

# Watch mode
bun run test:watch
```

**Angular/Vitest:**

```bash
cd app/roon-web-ng-client
bun run ng test --include="**/specific.component.spec.ts"
```

---

## Code Style Guidelines

### Bun Formatter Configuration

Formatting uses Bun's built-in formatter (`bun fmt`), configured in the root `bunfig.toml` `[fmt]` section:

- **Quotes:** Double quotes (`"`)
- **Semicolons:** Required
- **Arrow parens:** Always
- **Trailing commas:** ES5
- **Quote props:** consistent
- **Bracket spacing:** true
- **Line width:** 120 from `.editorconfig` (no `printWidth` override in `bunfig.toml`)
- **Ignored paths:** `**/roon-kit/**` (vendored code); nested `.gitignore` files apply, so generated dirs (`.angular/cache`, `dist`, `coverage`, `bin`) stay excluded

Run `bun run fmt` to format the repository and `bun run fmt:check` to check formatting without writing.

### Bun Lint / ESLint Rules

- **Runner:** Non-Angular workspaces run Bun's native linter with the shared ESLint flat configs via `bun lint --no-script --type-aware`; Angular keeps `ng lint` with `angular-eslint`
- **Import sorting:** Auto-sorted via `eslint-plugin-simple-import-sort`
- **Unused imports:** Automatically removed
- **Console:** Forbidden (use logger instead)
- **Type checking:** Strict TypeScript rules enabled

### Import Order (Enforced)

Imports are auto-sorted in this order:

1. **Mocks first** - Files matching `@mock*` or `*.mock*`
2. **External packages** - Third-party modules
3. **Internal via aliases** - Path aliases like `@infrastructure`, `@data`, `@service`
4. **Relative imports** - `./` and `../`

Example:

```typescript
import { nanoidMock } from "@mock";
import { clientManagerMock } from "../service/client-manager.mock";

import { Subject } from "rxjs";
import { Hono } from "hono";

import { logger } from "@infrastructure";
import { clientManager } from "@service";
import { Command } from "@nihilux/roon-web-model";

import { handleCommand } from "./command-handler";
```

### Path Aliases

**API (`app/roon-web-api`):**

- `@infrastructure` → `src/infrastructure`
- `@data` → `src/data`
- `@mock` → `src/mock`
- `@service` → `src/service`
- `@roon-kit` → `src/roon-kit`
- `@router` → `src/router`

**Client (`packages/roon-web-client`):**

- `@mock` → `src/mock`

**Angular (`app/roon-web-ng-client`):**

- `@components/*` → `src/app/components/*`
- `@services/*` → `src/app/services/*`
- `@model` → `src/app/model`

### Naming Conventions

| Type                     | Convention         | Example                      |
| ------------------------ | ------------------ | ---------------------------- |
| Variables/functions      | `camelCase`        | `clientId`, `getZone`        |
| Classes/interfaces/types | `PascalCase`       | `ClientManager`, `ZoneState` |
| Constants                | `UPPER_SNAKE_CASE` | `DEFAULT_PORT`               |
| Files                    | `kebab-case`       | `client-manager.ts`          |
| Test files               | `*.test.ts`        | `api-router.test.ts`         |
| Mock files               | `*.mock.ts`        | `client-manager.mock.ts`     |
| Angular selectors        | `nr-prefix`        | `nr-zone-player`             |

### Error Handling

- Use typed catch: `(err: unknown)`
- Log errors via logger: `logger.error(err, "context message")`
- Never use `console.log/error/warn`

### Comments

- **DO NOT add comments** unless explicitly requested
- Code should be self-documenting

---

## Bun Test Configuration

### Runner and Config (API & Client)

- API and client tests use Bun's native test runner (`bun test`)
- Each package has a `bunfig.test.toml`, passed with `--config=./bunfig.test.toml` in the `test` and `test:watch` scripts
- **Imports:** Import test APIs (`describe`, `it`, `test`, `expect`, hooks) and `vi` explicitly from `"bun:test"`; do not rely on test globals
- **Mock type:** Use `type Mock = ReturnType<typeof vi.fn>;` for mock annotations; `bun:test`'s exported `Mock` type requires a function type argument
- **Mock helpers:** `*.mock.ts` helpers call `void vi.mock(...)`; API keeps `globals = "vitest"` in `bunfig.test.toml` because Bun 1.5 only hoists `vi.mock()` in helper modules in that mode. Inline `vi.mock()` in a test file uses `await vi.mock(...)`
- **No Vitest shim:** `types/vitest-globals.d.ts` was removed; API/client tsconfigs include only `src/**/*.ts`
- **Client environment:** `environment = "happy-dom"` in `packages/roon-web-client/bunfig.test.toml`
- **Timeout:** 30000 ms via `--timeout 30000` in the test scripts

### Coverage Contract

- **Provider:** Bun's native coverage provider (text reporter)
- **Thresholds:** per file, 100% lines and 100% functions (`coverageThreshold = { lines = 1.0, functions = 1.0 }`) for both API and client
- **Not enforced by Bun 1.5:** branch coverage and statement coverage gates; only the per-file line and function thresholds apply
- **Loaded files only:** coverage counts files actually loaded by the tests, not every file in `src`
- **Istanbul ignore comments** (`/* istanbul ignore ... */`) are ignored by Bun

### Angular Tests

The Angular app stays on `@angular/build:unit-test` with Vitest (`ng test`); the Bun test migration does not touch it.

### Coverage Exclusions

Excluded through `coveragePathIgnorePatterns` in each package's `bunfig.test.toml`:

**API (`app/roon-web-api/bunfig.test.toml`):**

- `src/index.ts` - Entry points
- `src/build.ts` - Build scripts
- `src/setup-test.ts` - Test setup
- `src/roon-kit/**` - Vendored code
- `src/infrastructure/logger.ts` - Logging setup
- `src/infrastructure/host-info.ts` - Host config
- `src/router/app-router.ts` - Bun-specific static serving
- `src/**/*.mock.ts` - Mock files
- `src/**/*.test.ts` - Test files
- `../../packages/**` - Workspace packages

**Client (`packages/roon-web-client/bunfig.test.toml`):**

- `../roon-web-model/**` - Workspace packages
- `src/build.ts` - Build scripts
- `src/mock/**` - Mock files
- `src/**/index.ts` - Barrel files
- `src/**/*.mock.ts` - Mock files
- `src/**/*.test.ts` - Test files

### Mock Pattern

```typescript
// src/service/client-manager.mock.ts
import { vi } from "bun:test";

type Mock = ReturnType<typeof vi.fn>;

const register: Mock = vi.fn();
const unregister: Mock = vi.fn();

export const clientManagerMock = { register, unregister };

void vi.mock("./client-manager", () => ({
  clientManager: clientManagerMock,
}));
```

### Test Pattern

```typescript
// Mock imports FIRST
import { clientManagerMock } from "../service/client-manager.mock";

// External imports
import { beforeEach, describe, expect, it, vi } from "bun:test";

// Internal imports
import { apiRouter } from "./api-router";

describe("module test suite", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should do something", async () => {
    const res = await apiRouter.request("/endpoint", { method: "GET" });
    expect(res.status).toBe(200);
  });
});
```

Both examples import from `"bun:test"`. The former Vitest ambient type shim has been removed; only the Angular app keeps Vitest tests.

---

## Important Notes

## Important Rules

1. **Never use `console.log/warn/error`** - Use `logger` from `@logger`
2. **No unused imports** - lint will error; use `lint:fix` to auto-remove
3. **Always handle errors** - Catch, log, and throw appropriate custom errors
4. **Update session cookies** - After session operations, call `c.set("sessionCookie", newValue)`
5. **Environment config** - Access via `environment` from `@environment`, never `process.env` directly
6. **Type exports** - Use barrel files (`index.ts`) to re-export from modules
7. **Relative imports** - Include `.ts` extension for same-module imports
8. **NEVER fix linter issues by disabling rules** - ALWAYS fix the issue
9. **ALWAYS validate changes via tests and lint**
10. **ALWAYS Maintain code coverage to configured threshold:** ALWAYS add test when adding features

### Commits

- **Conventional commits required** - Use `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, etc.
- **Squash on merge** enabled

### Before Submitting PR

1. Run `bun run typecheck` - Fix all type errors
2. Run `bun run fmt:check` - Fix formatting issues with `bun run fmt`
3. Run `bun run lint` - Fix all errors
4. Run `bun run test` - All tests must pass with coverage thresholds met
5. CI must pass (runs on every PR)

### Files Not to Modify

- `src/roon-kit/**/*` - Vendored from external source, keep as-is
- `*.mock.ts` files in `src/mock/` - Global mocks, modify carefully

### CI/CD

- CI workflow: `.github/workflows/ci.yml`
- Runs: `bun install --frozen-lockfile`, `typecheck`, `fmt:check`, `build`, `lint`, `test`
- CD workflow: `.github/workflows/cd.yml` (Docker image publishing)
