import { describe, expect, it } from "vitest";
import { inRangeBps, isFullWindow, isPartialWindow, isZeroWindow } from "./span";

describe("isPartialWindow", () => {
  it("is true for 1 of 3 seconds", () => {
    expect(inRangeBps(1, 3)).toEqual({ bps: 3333 });
    expect(isPartialWindow(1, 3)).toBe(true);
    expect(isZeroWindow(0, 3)).toBe(true);
    expect(isFullWindow(3, 3)).toBe(true);
    expect(isPartialWindow(0, 3)).toBe(false);
    expect(isPartialWindow(3, 3)).toBe(false);
  });
});
