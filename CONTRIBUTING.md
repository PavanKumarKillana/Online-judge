# Contributing to SynapseJudge

Thank you for taking the time to improve SynapseJudge. This guide describes a safe, repeatable workflow for making changes to the frontend, backend, database schema, and documentation.

## Repository layout

- `frontend/` — Next.js application, React components, routes, and browser-side integrations.
- `backend/` — Express API, service layer, Socket.io handlers, Prisma integration, and code-execution orchestration.
- `backend/prisma/` — Prisma schema and database seed data.
- `docs/` — Architecture, API, database, deployment, and project planning documentation.
- `scripts/` — Local and deployment support scripts.

## Prerequisites

Install the following before starting local development:

- Node.js 20 or newer and npm.
- PostgreSQL compatible with the version configured for the project.
- Docker Engine or Docker Desktop with Linux containers enabled. The judge uses Docker to execute submitted programs in isolated containers. On Linux, membership in the `docker` group grants root-equivalent control of the host; only grant it to trusted users on a machine you administer.
- A Google Gemini API key for features that call the AI service.

Check the installed versions:

```bash
node --version
npm --version
docker --version
```

## Local setup

### 1. Clone the repository

```bash
git clone https://github.com/PavanKumarKillana/Online-judge.git
cd Online-judge
```

### 2. Configure the backend

Create `backend/.env` locally. Do not commit this file.

```env
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/online_judge_db"
JWT_SECRET="replace-with-a-long-random-secret"
GEMINI_API_KEY="your-gemini-api-key"
CLIENT_URL="http://localhost:3000"
```

Use credentials for your own local PostgreSQL instance. Keep real API keys and passwords out of source control, issue comments, screenshots, and logs.

### 3. Install the locked backend dependencies and prepare the database

```bash
cd backend
npm ci
npx prisma db push
npm run dev
```

The backend development script starts the TypeScript server through `tsx` and restarts it when files under `src/` change.

### 4. Configure and start the frontend

In a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL="http://localhost:5000/api/v1"
NEXT_PUBLIC_SOCKET_URL="http://localhost:5000"
```

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If your local reverse proxy uses a same-origin API route, use the corresponding relative URL configuration described in [the deployment guide](docs/deployment.md).

## Useful project commands

| Area | Command | Purpose |
| --- | --- | --- |
| Backend | `npm run dev` | Start the Express/TypeScript development server. |
| Backend | `npm start` | Start the backend using the configured TypeScript entry point. |
| Backend | `npm run build` | Generate the Prisma client. |
| Frontend | `npm run dev` | Start the Next.js development server. |
| Frontend | `npm run build` | Create a production frontend build. |
| Frontend | `npm start` | Serve the production frontend build. |
| Frontend | `npm run lint` | Run the configured ESLint command. |

The backend package currently defines a placeholder `test` script that exits with an error; do not treat `npm test` as a passing automated test suite. Run the checks that are actually configured for the area you change and record any checks that could not be run.

## Change workflow

1. Create a focused branch from the current default branch.
2. Keep each change scoped to one concern (for example, API documentation or a specific bug fix).
3. Update documentation when behavior, configuration, or API contracts change.
4. Never commit `.env` files, credentials, private keys, database dumps, or generated build output.
5. Before opening a pull request, review the diff and check that no secrets or unrelated files are included.
6. In the pull request description, summarize the behavior changed, list the checks run, and mention any known limitations.

## Working on the code-execution engine

The judge executes user-submitted code, so changes to execution, container creation, input handling, or output comparison require extra care.

- Preserve the sandbox's resource and network restrictions.
- Do not expose hidden test-case data to browser responses.
- Validate user-controlled request data at the API boundary.
- Avoid logging source code, credentials, or other sensitive request content unnecessarily.
- Test both successful submissions and failure cases such as compilation errors, runtime errors, timeouts, and malformed input.

## Documentation

See the [system architecture](docs/architecture.md), [API reference](docs/api.md), [database design](docs/database.md), and [AWS deployment guide](docs/deployment.md) for more project-specific details.
