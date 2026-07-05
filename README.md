# SauceDemo Playwright — AI QA Series Starter Repo

E2E test suite for [saucedemo.com](https://www.saucedemo.com), built with Playwright + TypeScript.
Used as the hands-on project throughout the AI QA series.

## Setup

```bash
# 1. Clone
git clone <repo-url>
cd saucedemo-playwright

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install chromium

# 4. Run all tests
npx playwright test

# 5. View the HTML report
npx playwright show-report
```

## Run options

```bash
npx playwright test                        # all tests, headless
npx playwright test --headed               # with browser visible
npx playwright test --ui                   # interactive UI mode
npx playwright test tests/login.spec.ts    # single file
npx playwright test --grep "standard_user" # by test name pattern
```

## Project structure

```
fixtures/       auth.ts              loggedInPage fixture (auto-login)
pages/          *.ts                 Page Object Model classes
tests/          *.spec.ts            Test specs (one file per flow)
test-data/      users.ts             Users, products, error messages as constants
CLAUDE.md                            Claude Code reads this every session
.claude/skills/ playwright-test-standard.md   Agent Skill for test generation
.github/        copilot-instructions.md       Copilot team standards
                workflows/playwright.yml      CI pipeline
```

## Users

| Username                | Behaviour                        |
|-------------------------|----------------------------------|
| standard_user           | Normal — use for all happy paths |
| locked_out_user         | Blocked at login                 |
| problem_user            | Broken UI — do not use for happy paths |
| performance_glitch_user | 5s login delay                   |

Password for all users: `secret_sauce`

## AI tools configured

- **Claude Code**: reads `CLAUDE.md` for project conventions on every session
- **GitHub Copilot**: reads `.github/copilot-instructions.md` for selector and assertion standards
- **Claude Agent Skill**: `.claude/skills/playwright-test-standard.md` is applied automatically when generating tests
