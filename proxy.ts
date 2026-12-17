import { NextResponse, type NextRequest } from "next/server";
import matches from "./src/data/showcase-destinations.json";

const schema = "/schemas/open-forecast-receipt/v0.1.0/schema.json";
const headers = {
  "X-Robots-Tag": "noindex, noarchive",
  "Cache-Control": "public, max-age=300",
};

// Only exact historical HTML bookmarks have a replacement. Never send
// requests with a body, query parameters or a machine API to a web page.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (request.method === "GET" || request.method === "HEAD") {
    if (path === "/robots.txt") {
      return new NextResponse("User-agent: *\nAllow: /\n", {
        headers: { ...headers, "Content-Type": "text/plain; charset=utf-8" },
      });
    }
    const next = path === schema ? schema : Object.hasOwn(matches, path)
      ? matches[path as keyof typeof matches] : null;
    if (next) {
      const production = process.env.NEXT_PUBLIC_OFL_ENVIRONMENT === "production"
        || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID === "oflapp-prod";
      const destination = new URL(next, production ? "https://ipulseai.com" : "https://ipulse-ui-staging.vercel.app");
      const response = NextResponse.redirect(destination, 308);
      for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
      return response;
    }
  }
  return new NextResponse("Forecast Library has been retired.\n", {
    status: 410, headers: { ...headers, "Content-Type": "text/plain; charset=utf-8" },
  });
}
