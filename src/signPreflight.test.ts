import { describe, expect, it } from "vitest";
import {
  MAX_HEAD_AGE_SEC,
  WAX_MAINNET_CHAIN_ID,
  planSignPreflight,
  wrongChainMustNotReachDevice,
} from "./signPreflight";

describe("signPreflight", () => {
  it("allows a fresh WAX head and refuses wrong chain or stale head", () => {
    const ok = planSignPreflight({
      chainId: WAX_MAINNET_CHAIN_ID,
      headAgeSec: 12,
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.mayPromptDevice).toBe(true);
      expect(ok.executed).toBe(false);
    }

    expect(
      planSignPreflight({
        chainId: "00".repeat(32),
        headAgeSec: 1,
      }).ok
    ).toBe(false);

    expect(
      planSignPreflight({
        chainId: WAX_MAINNET_CHAIN_ID,
        headAgeSec: MAX_HEAD_AGE_SEC + 1,
      }).ok
    ).toBe(false);

    expect(wrongChainMustNotReachDevice()).toBe(true);
  });
});
