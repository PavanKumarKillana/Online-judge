const DEFAULT_ALLOWED_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

/**
 * Checks browser origins against the local development origins and the
 * explicitly configured frontend origin. Non-browser requests have no Origin
 * header and are handled separately by the CORS middleware.
 */
export function isAllowedOrigin(
  origin: string | undefined,
  configuredClientUrl?: string,
  allowLocalDevelopmentOrigins = false
): boolean {
  if (!origin) return true;

  const allowedOrigins = new Set<string>();
  if (allowLocalDevelopmentOrigins) {
    DEFAULT_ALLOWED_ORIGINS.forEach((origin) => allowedOrigins.add(origin));
  }
  if (configuredClientUrl) {
    try {
      allowedOrigins.add(new URL(configuredClientUrl).origin);
    } catch {
      // An invalid CLIENT_URL must not widen the CORS allowlist.
    }
  }

  return allowedOrigins.has(origin);
}
