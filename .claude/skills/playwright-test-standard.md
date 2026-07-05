# Skill: Playwright Test Standard

Apply this skill whenever writing, reviewing, or refactoring Playwright tests in this project.

## Selectors
- Use ONLY `[data-test="..."]` attribute selectors
- NEVER use CSS classes, element IDs, or XPath
- If no `data-test` attribute exists on a target element, flag it and stop — do not use a fallback

## File structure
- Locators go in `pages/` as `readonly Locator` properties — never inline in tests
- Tests go in `tests/` and call page object methods only

## Auth
- Import `test` and `expect` from `../fixtures/auth`
- Use the `loggedInPage` fixture — never repeat login steps in a test

## Test structure
- One `test.describe()` block per file, named after the page or flow
- Test name format: `[actor] [action] and [expected result]`
- Every test must have at least one assertion

## Assertions
- `expect(locator).toHaveText()` — exact text
- `expect(locator).toContainText()` — partial text
- `expect(locator).toBeVisible()` / `.not.toBeVisible()`
- `expect(page).toHaveURL(/pattern/)`
- NEVER use `page.textContent()` or `await locator.textContent()` in assertions

## Waits
- Playwright auto-waits — do not add manual `page.waitForTimeout()`
- For navigation after a button click, use `page.waitForURL('**/target.html')`

## Coverage
When generating tests for a flow, produce:
1. Happy path with `standard_user` and valid data
2. At least one negative case (invalid input or wrong state)
3. At least one edge case (empty field, boundary value, post-action state)
