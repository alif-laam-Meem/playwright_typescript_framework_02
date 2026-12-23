# Playwright framework 02 (concise)

A smaller version of the layered framework in `../playwright_typescript_framework_01` (named `playwright_proj_03` until the user renames it). See `README.md` for the layers, commands and run order. This folder is not in git, so deleted or overwritten work can't be recovered.

## Working with the user

- The user is learning Playwright and TypeScript with these projects. Use simple, easy language and go step by step.
- Explain things by execution order: what runs, when, and in which file.
- For exercises, give the task and hints and let the user write the code. When they say "check my code", read it, run the type check and the relevant tests, then give feedback.
- Do not add a "Written for: ..." line to replies.

## Design decisions

- Keep it concise. The layers are `tests/`, `fixtures/`, `pages/`, `scripts/` and `data/`; don't add more unless the user asks.
- `scripts/` stays separate from `tests/` because the user wanted the login step there.
- Left out on purpose: base page, header component, helpers, logger, global setup and teardown, `.env` loading, visual tests and CI.
- Header actions (`openCart()`, `logout()`) are in `InventoryPage`.
- The session path `playwright/.auth/user.json` is written in both `playwright.config.ts` and `scripts/auth.setup.ts`. Change both together.

