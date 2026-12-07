import { describe, expect, it } from "vitest";
import { inRangeBps, isFullWindow, isZeroWindow } from "./span";

describe("isZeroWindow", () => {
  it("is true only when inRangeSec is 0", () => {
    expect(inRangeBps(0, 3)).toEqual({ bps: 0 });
    expect(isZeroWindow(0, 3)).toBe(true);
    expect(isFullWindow(0, 3)).toBe(false);
    expect(isZeroWindow(3, 3)).toBe(false);
    expect(isFullWindow(3, 3)).toBe(true);
  });
});
