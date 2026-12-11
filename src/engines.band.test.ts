import { describe, expect, it } from "vitest";
import { ALL_CLEAR, SEED_IN_PAGE, failedCount, highPitfallCount, isClearPosture, passedCount, readinessBand } from "./engines";

describe("readiness bands", () => {
  it("is clear only when every item passes", () => {
    expect(passedCount(ALL_CLEAR)).toBe(5);
    expect(failedCount(ALL_CLEAR)).toBe(0);
    expect(readinessBand(ALL_CLEAR)).toBe("clear");
    expect(highPitfallCount(ALL_CLEAR)).toBe(0);
    expect(isClearPosture(ALL_CLEAR)).toBe(true);
    expect(readinessBand(SEED_IN_PAGE)).toBe("partial");
    expect(highPitfallCount(SEED_IN_PAGE)).toBe(1);
    expect(isClearPosture(SEED_IN_PAGE)).toBe(false);
  });
});
