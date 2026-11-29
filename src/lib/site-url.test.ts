import { describe, expect, it } from "vitest";
import { buildCallbackUrl, resolveSiteOrigin } from "@/lib/site-url";

describe("resolveSiteOrigin", () => {
  it("keeps localhost requests local even when a production NEXT_PUBLIC_SITE_URL is set", () => {
    expect(
      resolveSiteOrigin({
        host: "localhost:3000",
        envSiteUrl: "https://lingua.vercel.app/",
      }),
    ).toBe("http://localhost:3000");
  });

  it("prefers canonical NEXT_PUBLIC_SITE_URL on Vercel and strips trailing slashes", () => {
    expect(
      resolveSiteOrigin({
        forwardedHost: "lingua-git-main-user.vercel.app",
        forwardedProto: "https",
        envSiteUrl: "https://lingua.vercel.app/",
      }),
    ).toBe("https://lingua.vercel.app");
  });

  it("ignores localhost NEXT_PUBLIC_SITE_URL when running on a deployed Vercel domain", () => {
    expect(
      resolveSiteOrigin({
        forwardedHost: "lingua.vercel.app",
        forwardedProto: "https",
        envSiteUrl: "http://localhost:3000",
      }),
    ).toBe("https://lingua.vercel.app");
  });

  it("handles comma-separated x-forwarded-host and x-forwarded-proto headers", () => {
    expect(
      resolveSiteOrigin({
        forwardedHost: "lingua.vercel.app, internal.proxy",
        forwardedProto: "https, http",
      }),
    ).toBe("https://lingua.vercel.app");
  });

  it("falls back to VERCEL_PROJECT_PRODUCTION_URL when headers are absent", () => {
    expect(
      resolveSiteOrigin({
        vercelProductionUrl: "lingua.vercel.app",
      }),
    ).toBe("https://lingua.vercel.app");
  });

  it("rejects malformed host headers", () => {
    expect(
      resolveSiteOrigin({
        forwardedHost: "evil.com/path@attacker",
        vercelProductionUrl: "lingua.vercel.app",
      }),
    ).toBe("https://lingua.vercel.app");
  });
});

describe("buildCallbackUrl", () => {
  it("builds a clean callback URL with no double slashes", () => {
    expect(buildCallbackUrl("https://lingua.vercel.app/", "/onboarding")).toBe(
      "https://lingua.vercel.app/auth/callback?next=%2Fonboarding",
    );
  });

  it("blocks open redirect targets in next", () => {
    expect(buildCallbackUrl("https://lingua.vercel.app", "https://evil.com")).toBe(
      "https://lingua.vercel.app/auth/callback?next=%2Fdashboard",
    );
  });
});
