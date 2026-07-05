# GitHub Copilot — Project Standards

## This project: SauceDemo Playwright (TypeScript)

### Selectors
- Use ONLY `[data-test="..."]` CSS attribute selectors
- Never suggest CSS classes (.btn), IDs (#username), or XPath

### Page objects
- All locators are defined as `readonly` Locator properties in the constructor
- All page interactions are methods on the page object class
- Never use `page.fill()`, `page.click()`, `page.locator()` inside test files

### Tests
- Import `test` and `expect` from `../fixtures/auth` — not from `@playwright/test` directly
- The `loggedInPage` fixture provides an already-authenticated page — never add login steps to tests
- Every test file has one `test.describe()` block named after the page or flow
- Test names follow the pattern: `[actor] [action] and [expected outcome]`
  - Good: `standard_user can log in and reach the inventory page`
  - Bad: `login test`, `test 1`

### Assertions
- `expect(locator).toHaveText('...')` for exact text match
- `expect(locator).toContainText('...')` for partial text
- `expect(locator).toBeVisible()` for visibility
- `expect(page).toHaveURL(/pattern/)` for URL checks
- Never: `expect(await locator.textContent()).toBe('...')`

### Coverage per feature
When generating tests, always include:
1. Happy path (standard_user, valid data)
2. At least one negative case (invalid input, wrong state)
3. At least one edge case where applicable
