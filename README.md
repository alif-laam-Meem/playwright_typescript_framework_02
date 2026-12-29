# Concise Playwright + TypeScript framework

An end-to-end test framework built with Playwright and TypeScript. It uses the Page Object Model, custom fixtures, data-driven tests, and a login that runs once, is saved as a storage state and is shared by the UI tests. The UI tests run in Chromium and Firefox. Tests run in parallel, each in its own clean browser session, and a failed test saves a screenshot and a trace. GitHub Actions runs all the tests on every push and pull request.

UI tests run against [saucedemo.com](https://www.saucedemo.com) and API tests against [jsonplaceholder](https://jsonplaceholder.typicode.com), both public demo sites.

## What is tested

| File | Tests |
| --- | --- |
| `tests/login.spec.ts` | A standard user can log in; an error for a locked out user, a wrong password, an empty username and an empty password, one test per case |
| `tests/inventory.spec.ts` | Sorting by price, removing a product from the products page, logging out |
| `tests/cart.spec.ts` | Removing one product on the cart page while the others stay |
| `tests/cart-data.spec.ts` | Adding each product from the product list, one test per product; removing the only product so the cart is empty |
| `tests/checkout.spec.ts` | Buying a product, from the cart to the confirmation; an error for each empty field (first name, last name, postal code), one test per field |
| `tests/api.spec.ts` | Getting and creating a post through the API |

## Setup

You need [Node.js](https://nodejs.org) installed.

```sh
npm ci
npx playwright install chromium firefox
npm test
```

## Layers

| Folder | What it holds |
| --- | --- |
| `tests/` | The tests: what to check |
| `fixtures/` | Creates the page objects, prepares a filled cart, and hands them to the tests |
| `pages/` | Page objects: the locators and actions for each page |
| `scripts/` | The login step, which runs once before the UI tests |
| `data/` | The standard user, the product list, the checkout customer, and the login and checkout errors |

Settings, including the site addresses, are in `playwright.config.ts`.

How the layers work together:

- A test asks for a page object by name, for example `{ inventoryPage }`, and the fixture creates it.
- A test that needs a product in the cart asks for `{ filledCart }`. The fixture opens the products page, adds the Backpack and opens the cart, then hands over the cart page. The checkout tests use it.
- Fixtures run only for the tests that ask for them.
- Page objects hold the locators and the actions. The checks (`expect`) stay in the tests, except in `filledCart`, which checks that the cart is ready before the test starts.

## Projects

| Project | What it runs | Notes |
| --- | --- | --- |
| `setup` | `scripts/auth.setup.ts` | Logs in and saves the session |
| `api` | `tests/api.spec.ts` | Doesn't open a browser or need the login |
| `ui` | All the other files in `tests/` | Runs in Chromium, after `setup` |
| `firefox` | The same tests as `ui` | Runs in Firefox, after `setup` |

## Login and storage state

The UI tests don't log in one by one. The `setup` project logs in once, and every UI test reuses that login.

**1. The setup runs first, as a dependency.** In `playwright.config.ts`, the `ui` and `firefox` projects depend on `setup`, so Playwright always runs the login before the UI tests:

```ts
dependencies: ['setup'],
```

**2. The setup captures the storage state.** After logging in, `scripts/auth.setup.ts` waits for the products page, then saves the browser's cookies and local storage to a file:

```ts
await page.context().storageState({ path: 'playwright/.auth/user.json' });
```

**3. The UI tests load it.** The `ui` and `firefox` projects use the same file, so each test gets its own clean browser session that is already logged in:

```ts
storageState: 'playwright/.auth/user.json',
```

Good to know:

- The file is written again on every run that includes `setup`. It is in `.gitignore` because it holds login data, so don't commit it.
- The path is written in `playwright.config.ts` (once for `ui` and once for `firefox`) and in `scripts/auth.setup.ts`. Change them together.
- `tests/login.spec.ts` uses an empty storage state, because its tests must start logged out.
- To skip the login while debugging, add `--no-deps`. This uses the last saved session. If a test lands on the login page, the session is too old: run `npx playwright test --project=setup` to save a new one.

## What runs when

1. Playwright reads `playwright.config.ts`.
2. It loads the test files and lists the tests.
3. The `setup` and `api` projects run. `setup` logs in and saves the session to `playwright/.auth/user.json`.
4. The `ui` and `firefox` projects run at the same time. Each test starts already logged in, using that session.
5. The HTML report is saved in `reports/html`.

If the login fails, the UI tests are skipped.

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Runs everything |
| `npm run test:smoke` | Runs the login and the smoke tests |
| `npm run test:ui` | Runs the login and the UI tests in Chromium |
| `npm run test:api` | Runs the API tests |
| `npm run test:headed` | Runs the login and the UI tests in a visible Chromium browser |
| `npm run report` | Opens the last HTML report |
| `npm run typecheck` | Checks the TypeScript code |

### Smoke tests

The most important tests have the `@smoke` tag: logging in, buying a product and getting a post through the API. Run them for a quick check, and run `npm test` for the full check.

| Command | What it does |
| --- | --- |
| `npm run test:smoke` | Runs only the smoke tests |
| `npx playwright test --grep "@smoke" --list` | Lists the smoke tests without running them |
| `npx playwright test --grep-invert "@smoke"` | Runs all the other tests |

`setup` runs each time, even without the tag, because the UI tests depend on it.

### Running and debugging one test

| Command | What it does |
| --- | --- |
| `npx playwright test cart.spec.ts --project=ui` | Runs one file |
| `npx playwright test -g "remove a product" --project=ui` | Runs the tests with this text in the title |
| `npx playwright test cart.spec.ts --project=ui --debug` | Opens the Playwright Inspector to go step by step |
| `npx playwright test --project=firefox` | Runs the login and the UI tests in Firefox |
| `npx playwright test --workers=1` | Runs the tests one at a time |

When a test fails, a screenshot and a trace are saved in `test-results/`. The HTML report shows both.

## Continuous integration

`.github/workflows/ci.yml` runs on every push and pull request, on a Windows machine:

1. Downloads the repo and sets up Node.js 24.
2. Installs the packages with `npm ci`, then the Chromium and Firefox browsers.
3. Runs all the tests with `npx playwright test`.
4. Uploads `reports/html` and `test-results` as the `playwright-report` artifact, even when a test fails.

To see the results, open the run in the repo's **Actions** tab and download the artifact at the bottom of the page.

On GitHub, a failed test is tried again up to 2 times, and a forgotten `test.only` makes the run fail. Both are set in `playwright.config.ts`.

## Adding a test

1. If the page is new, add a page object in `pages/` and register it in `fixtures/test.fixture.ts`.
2. Write the test in `tests/`, importing `test` and `expect` from the fixture file.

UI tests start logged in. To start logged out, see the `test.use(...)` line in `tests/login.spec.ts`.

To make a test part of the smoke tests, add the tag after the title: `test('title', { tag: '@smoke' }, async ...)`.

To test the cart with more products, add their names to `data/productList.json`. The names must match the shop exactly, and the tests don't need to change.

To test another checkout error, add an item to `data/checkoutErrors.json` with the field, the customer and the expected message.

To test another login error, add an item to `data/loginErrors.json` with a title, the user and the expected message.
