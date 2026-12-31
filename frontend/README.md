# SynapseJudge Frontend

This directory contains the Next.js frontend for SynapseJudge. The application provides the coding workspace, problem catalogue, real-time arena, mock interview experience, and visual algorithm profiler.

## Requirements

- Node.js 20 or newer
- npm
- A running SynapseJudge backend and PostgreSQL database for authenticated and data-backed features

## Local development

From the repository root, configure the frontend environment:

```bash
cp frontend/.env.example frontend/.env.local
```

Review `frontend/.env.local` and set the API and Socket.io URLs for your local backend. Then run:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Create an optimized production build. |
| `npm start` | Serve the production build. |
| `npm run lint` | Run ESLint using the project configuration. |

## Configuration

The frontend reads browser-exposed settings from `.env.local`. Variables prefixed with `NEXT_PUBLIC_` are bundled for browser use; never place API keys, passwords, signing secrets, or other confidential values in them.

See the root [README](../README.md), [contributor guide](../CONTRIBUTING.md), and [deployment guide](../docs/deployment.md) for full-stack setup and deployment instructions.
