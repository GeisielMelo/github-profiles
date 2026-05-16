import { describe, it, expect } from "vitest";
import { UrlFormatter } from "./UrlFormatter";

describe("UrlFormatter", () => {
  it("preserves https urls", () => {
    expect(UrlFormatter("https://example.com")).toBe("https://example.com");
  });

  it("preserves http urls", () => {
    expect(UrlFormatter("http://example.com")).toBe("http://example.com");
  });

  it("prepends https when missing", () => {
    expect(UrlFormatter("example.com")).toBe("https://example.com");
  });
});
