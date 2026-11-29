import { safeNext } from "@/lib/auth-schemas";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

/** Extracts the first value from a possibly comma-separated proxy header. */
function firstHeaderValue(value: string | null | undefined): string {
  if (!value) return "";
  return value.split(",")[0]?.trim() ?? "";
}

/** Validates a Host / X-Forwarded-Host header to prevent header injection (hostname + optional port). */
function sanitizeHost(raw: string | null | undefined): string | null {
  const host = firstHeaderValue(raw).toLowerCase();
  if (!host || host.length > 255) return null;
  if (/[\s/@\\]/.test(host)) return null;
  // IPv6 literal with optional port, or standard DNS hostname with optional port.
  if (!/^(\[[0-9a-f:]+\]|[a-z0-9.-]+)(:\d{1,5})?$/.test(host)) return null;
  return host;
}

function hostNameOnly(host: string): string {
  if (host.startsWith("[")) {
    const end = host.indexOf("]");
    return end >= 0 ? host.slice(0, end + 1) : host;
  }
  return host.split(":")[0] ?? host;
}

export function isLocalHost(host: string): boolean {
  return LOCAL_HOSTS.has(hostNameOnly(host.toLowerCase()));
}

function parseConfiguredOrigin(raw: string | null | undefined): { origin: string; isLocal: boolean } | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed.includes("://") ? trimmed : `https://${trimmed}`);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return { origin: url.origin, isLocal: isLocalHost(url.host) };
  } catch {
    return null;
  }
}

export interface OriginInput {
  forwardedHost?: string | null;
  host?: string | null;
  forwardedProto?: string | null;
  envSiteUrl?: string | null;
  vercelProductionUrl?: string | null;
  vercelUrl?: string | null;
}

/**
 * Resolves the canonical public origin for auth email links and OAuth/callback redirects.
 * - Keeps localhost requests local during development.
 * - In production (e.g. Vercel), prefers a non-local NEXT_PUBLIC_SITE_URL (stripped of trailing slashes)
 *   so preview deployments still redirect to a URL allowed in Supabase URL Configuration.
 * - Falls back cleanly to sanitized X-Forwarded-Host / Host or Vercel's built-in URL env vars.
 */
export function resolveSiteOrigin(input: OriginInput): string {
  const reqHost = sanitizeHost(input.forwardedHost) ?? sanitizeHost(input.host);
  const rawProto = firstHeaderValue(input.forwardedProto).toLowerCase();
  const reqProto = rawProto === "http" || rawProto === "https" ? rawProto : reqHost && isLocalHost(reqHost) ? "http" : "https";

  if (reqHost && isLocalHost(reqHost)) {
    return `${reqProto}://${reqHost}`;
  }

  const configured = parseConfiguredOrigin(input.envSiteUrl);
  if (configured && !configured.isLocal) {
    return configured.origin;
  }

  if (reqHost) {
    return `${reqProto}://${reqHost}`;
  }

  const vercelProd = parseConfiguredOrigin(input.vercelProductionUrl);
  if (vercelProd && !vercelProd.isLocal) {
    return vercelProd.origin;
  }

  const vercelPreview = parseConfiguredOrigin(input.vercelUrl);
  if (vercelPreview && !vercelPreview.isLocal) {
    return vercelPreview.origin;
  }

  return configured?.origin ?? "http://localhost:3000";
}

/** Builds a safe /auth/callback URL with no double slashes and a validated internal `next` target. */
export function buildCallbackUrl(origin: string, nextPath: string): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const target = safeNext(nextPath, "/dashboard");
  return `${cleanOrigin}/auth/callback?next=${encodeURIComponent(target)}`;
}
