import { describe, expect, it } from "vitest";
import { formatContactSubject } from "../landing/lib/contact-subject";

describe("formatContactSubject", () => {
  it("adds the product prefix to a regular subject", () => {
    expect(formatContactSubject("Bug report")).toBe(
      "[AI Context Companion] Bug report",
    );
  });

  it("trims surrounding whitespace", () => {
    expect(formatContactSubject("  License assistance  ")).toBe(
      "[AI Context Companion] License assistance",
    );
  });

  it("does not add the prefix twice", () => {
    expect(
      formatContactSubject("[AI Context Companion] Existing subject"),
    ).toBe("[AI Context Companion] Existing subject");
  });

  it("detects an existing prefix case-insensitively", () => {
    expect(
      formatContactSubject("[ai context companion] Existing subject"),
    ).toBe("[ai context companion] Existing subject");
  });

  it("returns an empty string for a blank subject", () => {
    expect(formatContactSubject("   ")).toBe("");
  });
});
