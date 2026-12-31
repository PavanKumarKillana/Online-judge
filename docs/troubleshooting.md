# Troubleshooting

This page collects common local-development issues and safe first checks. Commands assume the repository root unless a section says otherwise.

## Backend cannot start because an environment variable is missing

1. Copy the backend template: `cp backend/.env.example backend/.env`.
2. Set a valid local PostgreSQL `DATABASE_URL`.
3. Set a long, random `JWT_SECRET`.
4. Add `GEMINI_API_KEY` when using AI-powered features.
5. Restart the backend after changing environment variables.

Do not commit `backend/.env` or paste its contents into an issue.

## PostgreSQL connection errors

- Confirm that PostgreSQL is running.
- Check the hostname, port, database name, username, and password in `DATABASE_URL`.
- Ensure the database exists and accepts connections from your development machine.
- Run `npx prisma db push` from the `backend/` directory after configuring the connection.

Avoid opening PostgreSQL to the public internet to solve a local connection issue.

## Docker execution is unavailable

- Confirm Docker Engine or Docker Desktop is running.
- Run `docker version` and verify that both client and server information are shown.
- On Linux, check whether your user has permission to access the Docker daemon. Adding a user to the `docker` group grants highly privileged access; only do this on a trusted development machine.
- Check that the required language images can be pulled.

Do not disable the sandbox's network or resource restrictions to work around execution failures.

## Frontend cannot reach the backend

- Confirm the backend is listening on the configured port.
- Check `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_SOCKET_URL` in `frontend/.env.local`.
- For a local development setup, the examples point to the backend on port 5000.
- Restart the Next.js development server after changing `.env.local`.

Remember that `NEXT_PUBLIC_*` values are exposed to the browser and must not contain secrets.

## AI features return fallback responses

Check that `GEMINI_API_KEY` is configured in the backend environment and that the backend can reach the configured Google GenAI service. Provider quotas, model availability, network failures, or invalid credentials can cause fallback behavior. Do not publish the API key when requesting help.

## Before reporting an issue

Include the command you ran, the relevant sanitized error message, your operating system, Node.js version, and whether the issue affects the frontend, backend, database, Docker runner, or AI integration. Never include passwords, tokens, private keys, or hidden test data.
