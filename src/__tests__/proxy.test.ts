import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "../../proxy";
import matches from "../data/showcase-destinations.json";

afterEach(() => vi.unstubAllEnvs());

describe("retired Library", () => {
  it("preserves exact showcase bookmarks on only nine asset pages", () => {
    vi.stubEnv("NEXT_PUBLIC_OFL_ENVIRONMENT", "production");
    const targets = Object.values(matches);
    expect(new Set(targets).size).toBe(305);
    expect(new Set(targets.map(url => url.split("#")[0])).size).toBe(9);
    expect(Object.keys(matches)).toHaveLength(706);
    for (const [path, target] of Object.entries(matches)) {
      expect(path).toMatch(/^\/(forecasts|receipts|entities)\//);
      expect(target).toMatch(/^\/[a-z-]+\/[a-z0-9-]+\/audit\/forecast-receipts#f-[a-z0-9]{26}$/);
      const response = proxy(new NextRequest("https://forecastlibrary.com" + path + "?next=https://other.invalid", {
        headers: { "x-forwarded-host": "other.invalid" },
      }));
      expect(response.status).toBe(308);
      expect(response.headers.get("location")).toBe("https://ipulseai.com" + target);
      expect(response.headers.get("x-robots-tag")).toContain("noindex");
    }
  });
  it("keeps the schema available and points staging only to staging", () => {
    vi.stubEnv("NEXT_PUBLIC_OFL_ENVIRONMENT", "staging");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "oflapp-staging");
    for (const path of ["/schemas/open-forecast-receipt/v0.1.0/schema.json", Object.keys(matches)[0]]) {
      const response = proxy(new NextRequest("https://example.test" + path, { method: "HEAD" }));
      expect(response.headers.get("location")).toMatch(/^https:\/\/ipulse-ui-staging\.vercel\.app\//);
    }
  });
  it("serves no inventory, old API, catalog, alternate body submission or unmatched pages", async () => {
    for (const path of ["/", "/forecasts", "/sitemap.xml", "/about", "/api/v1/receipts/" + "a".repeat(64), "/receipts/fake", "/_next/data/old/index.json", "/entities/fake"]) {
      const response = proxy(new NextRequest("https://example.test" + path));
      expect(response.status).toBe(410);
      expect(response.headers.get("x-robots-tag")).toContain("noindex");
      expect(response.headers.get("location")).toBeNull();
    }
    expect(proxy(new NextRequest("https://example.test" + Object.keys(matches)[0], { method: "POST" })).status).toBe(410);
    const robots = await proxy(new NextRequest("https://example.test/robots.txt")).text();
    expect(robots).toContain("Allow: /");
    expect(robots).not.toContain("Sitemap");
  });
});
