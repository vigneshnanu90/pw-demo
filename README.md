# Playwright TodoMVC Demo

A TypeScript Playwright project that tests the Playwright TodoMVC demo using the Page Object Model.

## Prerequisites

- Node.js 20+
- npm

## Install

```bash
npm ci
npx playwright install chromium
```

## Run tests

```bash
npm test
```

Useful commands:

```bash
npm run test:headed
npm run test:debug
npm run report
```

## Project structure

- `tests/pages/todo-page.ts` - TodoMVC Page Object and stable UI actions/assertions
- `tests/test-data/todos.ts` - reusable test data
- `tests/todo.spec.ts` - end-to-end scenarios
- `playwright.config.ts` - Playwright configuration
- `.github/workflows/playwright.yml` - CI workflow
