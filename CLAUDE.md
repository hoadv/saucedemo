# SauceDemo Playwright — Project Memory

## Stack
- Framework: Playwright with TypeScript
- Test runner: `npx playwright test`
- Base URL: https://www.saucedemo.com

## Rules (always follow these)

### Selectors
- Use ONLY `[data-test="..."]` attributes
- NEVER use CSS classes, IDs, or XPath
- If a data-test attribute is missing on a real element, flag it — do not fall back to another selector

### Structure
- All selectors and page interactions live in `pages/` — never in `tests/`
- All tests use the auth fixture from `fixtures/auth.ts` — never repeat login steps in test files
- One `describe` block per test file, named after the page or flow
- Test names describe the user action and expected outcome:
  e.g. `standard_user can log in and reach the inventory page`

### Assertions
- Use `expect(locator).toHaveText()` or `.toContainText()` — NOT `page.textContent()`
- Use `expect(locator).toBeVisible()` / `.not.toBeVisible()` for presence checks
- Every test must have at least one assertion

### Test coverage per flow
- Minimum: one happy path + one negative case
- Checkout: must cover the full step 1 → step 2 → step 3 flow

## Commands
- Run all tests: `npx playwright test`
- Run headed: `npx playwright test --headed`
- Run one file: `npx playwright test tests/login.spec.ts`
- Open UI mode: `npx playwright test --ui`
- View last report: `npx playwright show-report`

## Folder layout
```
fixtures/        auth.ts (loggedInPage fixture)
pages/           LoginPage.ts, InventoryPage.ts, CartPage.ts, CheckoutPage.ts, ProductDetailPage.ts
tests/           login.spec.ts, inventory.spec.ts, cart.spec.ts, checkout.spec.ts, logout.spec.ts
test-data/       users.ts (USERS, PRODUCTS, ERROR_MESSAGES constants)
```

## Known site behaviours
- `performance_glitch_user` login takes ~5 s — use `waitForURL` with extended timeout if needed
- `problem_user` has broken images and broken sort — do NOT use for happy-path tests
- Cart badge element is removed from DOM (not just hidden) when cart count = 0
- Cart resets automatically after checkout finishes
- Cart is NOT cleared by logout — it persists (localStorage-backed) across logout/re-login; only "Reset App State" clears it
- The hamburger "Open Menu" control's real clickable element (`#react-burger-menu-btn`) has no `data-test` attribute and overlays/intercepts clicks on the `[data-test="open-menu"]` img beneath it — `InventoryPage.openMenu()` uses `{ force: true }` to work around this site defect
