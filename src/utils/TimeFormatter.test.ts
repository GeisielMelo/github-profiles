import { describe, it, expect } from "vitest";
import { TimeFormatter } from "./TimeFormatter";

describe("TimeFormatter", () => {
  it("formats ISO date as 'Month Year'", () => {
    expect(TimeFormatter("2020-01-15T00:00:00Z")).toMatch(/January 2020/);
  });
});
