# Environment Configuration

SynapseJudge uses separate environment files for the backend and frontend. Start from the committed example files and keep actual credentials local.

## Backend: `backend/.env`

| Variable | Purpose | Example |
| --- | --- | --- |
| `PORT` | HTTP server port | `5000` |
| `NODE_ENV` | Runtime mode | `development` |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://USER:PASSWORD@localhost:5432/online_judge_db` |
| `JWT_SECRET` | Secret used to sign session tokens | Use a long random value; do not reuse the example placeholder. |
| `GEMINI_API_KEY` | Credential for Google GenAI features | Obtain a key from your Google AI developer account. |
| `CLIENT_URL` | Exact frontend origin allowed by backend CORS | `http://localhost:3000` |

The backend validates `NODE_ENV`, `PORT`, `DATABASE_URL`, and `JWT_SECRET` during startup. AI functionality also requires a valid `GEMINI_API_KEY`.

CORS accepts requests without an `Origin` header and browser requests from the exact origin configured in `CLIENT_URL`. In development mode only, `http://localhost:3000` and `http://127.0.0.1:3000` are also allowed. Set `CLIENT_URL` to the frontend origin only (scheme, host, and optional port); do not include an API path. Other browser origins are rejected.

## Frontend: `frontend/.env.local`

| Variable | Purpose | Local example |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL for REST API requests | `http://localhost:5000/api/v1` |
| `NEXT_PUBLIC_SOCKET_URL` | Socket.io server origin | `http://localhost:5000` |

Variables prefixed with `NEXT_PUBLIC_` are intended for browser use and may be visible to every user of the site. Never put secrets in frontend environment variables.

## Create local files

From the repository root:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

Edit the copied files for your environment. Do not commit `.env`, `.env.local`, passwords, API keys, private keys, or production database URLs. If a credential is exposed, revoke or rotate it; deleting it from a later commit is not sufficient.
