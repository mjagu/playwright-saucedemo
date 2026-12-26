# playwright-saucedemo

- Playwright + TypeScript framework for saucedemo.com, using page objects and custom fixtures.
- Runs on Chromium, Firefox and WebKit.
- Page objects in `pages/`, fixtures in `fixtures/index.ts`, test data in `test-data/`, tests in `tests/`. Follow the `LoginPage` pattern.
- Count distinct tests, not browser runs.
- Never commit `.env`.
- Planned tests: wrong password, empty username, 6 products shown, sort by price, sort by name, add to cart, remove from cart, full checkout, checkout with missing first name, logout.
