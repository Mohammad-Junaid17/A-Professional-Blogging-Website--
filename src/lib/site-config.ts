const DEFAULT_SITE_URL = "https://www.ridawiway.com";

export const SITE_NAME = "Ridawi Way";
export const SITE_TAGLINE = "Encyclopaedia of Sunni Islam";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL
).replace(/\/+$/, "");

/**
 * Resolves the active base URL: uses window.location.origin on localhost so
 * local development and authentication redirects continue to work seamlessly,
 * and uses the configured SITE_URL everywhere else.
 */
export function getRuntimeBaseUrl(): string {
  if (typeof window !== "undefined") {
    const { hostname, origin } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return origin;
    }
  }
  return SITE_URL;
}

export function getAuthCallbackUrl(nextPath?: string): string {
  const base = getRuntimeBaseUrl();
  if (nextPath && nextPath !== "/") {
    return `${base}/auth/callback?next=${encodeURIComponent(nextPath)}`;
  }
  return `${base}/auth/callback`;
}
