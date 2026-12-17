import { describe, expect, it, vi } from "vitest";
import ReceiptPage from "../../app/receipts/[digest]/page";
import Archive from "../../app/[[...slug]]/page";
import { GET } from "../../app/api/v1/receipts/[digest]/route";
import sitemap from "../../app/sitemap";
import robots from "../../app/robots";

vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("HTTP404"); } }));

describe("direct dispatch without the retirement proxy", () => {
  it("serves neither public records nor sitemap inventory", async () => {
    expect(ReceiptPage).toThrow("HTTP404");
    expect(Archive).toThrow("HTTP404");
    expect(sitemap()).toEqual([]);
    expect(robots().sitemap).toBeUndefined();
    const response = GET();
    expect(response.status).toBe(410);
    expect(await response.text()).toBe("");
  });
});
