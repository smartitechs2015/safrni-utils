import { describe, expect, it } from "vitest";
import { formatCurrency, formatNumber } from "./format.js";

describe("format utilities", () => {
  it("formats currency with a default locale and currency", () => {
    expect(formatCurrency(25)).toBe("$25.00");
  });

  it("formats numbers", () => {
    expect(formatNumber(1200, "en-US")).toBe("1,200");
  });

  it("rejects non-finite numbers", () => {
    expect(() => formatCurrency(Number.NaN)).toThrow("value must be a finite number");
  });
});
