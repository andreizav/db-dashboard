/** Thrown by a service that has no address in this environment (it is optional, not broken). */
export class NotConfiguredError extends Error {
  constructor(variable: string) {
    super(`${variable} is not set`);
    this.name = 'NotConfiguredError';
  }
}

/**
 * Address of an optional service. The local default applies only in development:
 * inside a deployed container `localhost` is the container itself, never the service.
 */
export function serviceUrl(variable: 'REDIS_URL' | 'QDRANT_URL', localDefault: string): string {
  const value = process.env[variable]?.trim();
  if (value) return value;
  if (process.env.NODE_ENV !== 'production') return localDefault;
  throw new NotConfiguredError(variable);
}

/** `host:port` for the UI, without credentials. */
export function displayHost(url: string): string | undefined {
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
}

export interface ServiceStatus {
  online: boolean;
  configured: boolean;
  host?: string;
  latencyMs?: number;
  error?: string;
}

/** Runs one check and reports the result; a service without an address is `configured: false`. */
export async function checkService(address: () => string, ping: () => Promise<unknown>): Promise<ServiceStatus> {
  let host: string | undefined;
  const start = Date.now();
  try {
    host = displayHost(address());
    await ping();
    return { online: true, configured: true, host, latencyMs: Date.now() - start };
  } catch (err) {
    const configured = !(err instanceof NotConfiguredError);
    return { online: false, configured, host, error: (err as Error).message };
  }
}
