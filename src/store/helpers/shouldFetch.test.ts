import { describe, it, expect } from "vitest";
import { shouldFetch } from "./shouldFetch";

describe("shouldFetch", () => {
  it("returns true when force is true", () => {
    const result = shouldFetch({
      force: true,
      hasData: true,
      fetchedAt: Date.now(),
      durationValidity: 10_000,
    });

    expect(result).toBe(true);
  });

  it("returns true when no data", () => {
    const result = shouldFetch({
      force: false,
      hasData: false,
      fetchedAt: Date.now(),
      durationValidity: 10_000,
    });

    expect(result).toBe(true);
  });

  it("returns true when fetchedAt is null", () => {
    const result = shouldFetch({
      force: false,
      hasData: true,
      fetchedAt: null,
      durationValidity: 10_000,
    });

    expect(result).toBe(true);
  });

  it("returns false when data is still valid", () => {
    const now = Date.now();
    const result = shouldFetch({
      force: false,
      hasData: true,
      fetchedAt: now,
      durationValidity: 10_000,
    });

    expect(result).toBe(false);
  });
});
