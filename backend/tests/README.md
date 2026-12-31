# Backend tests

The backend test suite uses Node's built-in test runner through `tsx`, so tests can be written in TypeScript without a separate test framework.

## Run tests

From the repository root:

```bash
cd backend
npm ci
npm test
```

The test files live in `backend/tests/` and use the `.test.ts` suffix.

## Current coverage

- Output normalization and exact judge-output comparison.
- CORS origin allowlist behavior.
- Request-body validation success and failure paths.

## Adding a test

1. Add a focused `*.test.ts` file under `backend/tests/`.
2. Import the production function or middleware being tested.
3. Cover the expected behavior and at least one relevant edge or failure case.
4. Run `npm test` before opening a pull request.

Tests should not require a live database, external API credentials, or a running Docker daemon unless the test is explicitly marked and documented as an integration test.
