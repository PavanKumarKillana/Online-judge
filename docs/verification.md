# Local verification

Before submitting changes, run the checks relevant to the files you touched.

## Backend

```bash
cd backend
npm ci
npm test
```

## Frontend

```bash
cd frontend
npm ci
npm run lint
npm run build
```

## Pull request checklist

- [ ] The change addresses a specific behavior, defect, or maintenance need.
- [ ] Tests cover the changed behavior where practical.
- [ ] No credentials, local environment files, or generated build output are included.
- [ ] Documentation and example configuration are updated when behavior changes.
- [ ] Any security-sensitive change has been reviewed for unintended access or privilege expansion.

The GitHub Actions workflow runs the backend test command and frontend lint/build checks on pushes to `main` and pull requests. A local pass is useful feedback, but the remote workflow result is the final shared check.
