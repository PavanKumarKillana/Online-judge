# Code execution security notes

SynapseJudge executes submitted programs and must treat source code, standard input, and generated artifacts as untrusted.

## Isolation requirements

- Run each submission in a disposable container with no network access.
- Apply explicit CPU, memory, process-count, and wall-clock limits.
- Do not mount the host filesystem, Docker socket, cloud credentials, or application secrets into a submission container.
- Run as an unprivileged user where the selected runtime image supports it.
- Remove the container and temporary files after execution, including timeout and error paths.
- Keep compiler output and program output bounded before storing or returning them.

## Operational review

A Docker container is an isolation layer, not a complete security boundary. Production deployments should use a dedicated execution worker or stronger sandboxing technology, keep the Docker daemon inaccessible to untrusted users, and patch host kernels and runtime images regularly.

The checklist describes security expectations; it is not a claim that every control has been independently audited. Verify the implementation and deployment configuration before exposing code execution to the public internet.
