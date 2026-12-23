# Concise Playwright + TypeScript framework

A small Playwright framework. UI tests run against [saucedemo.com](https://www.saucedemo.com) and API tests against [jsonplaceholder](https://jsonplaceholder.typicode.com), both public demo sites.

## Setup

```sh
npm ci
npx playwright install chromium
npm test
```

## Layers

| Folder | What it holds |
| --- | --- |
| `tests/` | The tests: what to check |
| `fixtures/` | Creates the page objects and hands them to the tests |
| `pages/` | Page objects: the locators and actions for each page |
| `scripts/` | The login step, which runs once before the UI tests |
| `data/` | Test users |

Settings, including the site addresses, are in `playwright.config.ts`.

## What runs when

1. Playwright reads `playwright.config.ts`.
2. It loads the test files and lists the tests.
3. The `setup` and `api` projects run. `setup` logs in and saves the session to `playwright/.auth/user.json`.
4. The `ui` project runs. Each test starts already logged in, using that session.
5. The HTML report is saved in `reports/html`.

If the login fails, the UI tests are skipped.

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Runs everything |
| `npm run test:ui` | Runs the login and the UI tests |
| `npm run test:api` | Runs the API tests |
| `npm run test:headed` | Runs the UI tests in a visible browser |
| `npm run report` | Opens the last HTML report |
| `npm run typecheck` | Checks the TypeScript code |

## Adding a test

1. If the page is new, add a page object in `pages/` and register it in `fixtures/test.fixture.ts`.
2. Write the test in `tests/`, importing `test` and `expect` from the fixture file.

UI tests start logged in. To start logged out, see the `test.use(...)` line in `tests/login.spec.ts`.
