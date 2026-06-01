import { describe, expect, it } from "vitest";
import { isNonEmptyString, normalizeWhitespace, toKebabCase } from "./string.js";

describe("string utilities", () => {
  it("checks non-empty strings", () => {
    expect(isNonEmptyString("Safrni")).toBe(true);
    expect(isNonEmptyString("   ")).toBe(false);
  });

  it("normalizes whitespace", () => {
    expect(normalizeWhitespace("  Safrni   Utils  ")).toBe("Safrni Utils");
  });

  it("converts values to kebab case", () => {
    expect(toKebabCase("Safrni Shared Utils")).toBe("safrni-shared-utils");
  });
});
