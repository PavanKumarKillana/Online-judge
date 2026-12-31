# Security Policy

SynapseJudge handles authentication, persistent user data, AI-provider credentials, and execution of untrusted source code. Security reports should be handled carefully.

## Reporting a vulnerability

Please do not publish exploitable details in a public issue or pull request.

Use GitHub's **Report a vulnerability** option in the repository's Security tab to submit a private vulnerability report. Include:

- A concise description of the affected component and potential impact.
- The steps needed to reproduce the issue, using a local or otherwise authorized environment.
- Relevant request/response examples with tokens, passwords, personal data, and API keys removed.
- Any practical mitigation you have identified.

Please allow maintainers reasonable time to investigate and prepare a fix before sharing details publicly.

## Security-sensitive areas

Changes to these areas deserve additional review:

- **Code execution:** submitted programs must remain isolated; preserve Docker resource limits and network restrictions.
- **Test-case privacy:** hidden test inputs and expected outputs must not be returned to public client endpoints.
- **Authentication:** protect password hashes, signing secrets, and session cookies; do not log credentials.
- **Authorization:** enforce role and ownership checks on the server, not only in the UI.
- **AI integrations:** keep provider API keys on the server and validate untrusted input before using it.

## Secrets and local configuration

Use the committed `.env.example` files as templates. Store actual credentials in local environment files or a secrets manager. Never commit API keys, database passwords, private keys, session secrets, or production connection strings.

If a secret is accidentally committed, revoke or rotate it immediately. Removing it in a later commit does not make the exposed credential safe.
