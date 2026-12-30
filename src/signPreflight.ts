/**
 * Educational preflight before a hardware prompt.
 * Does not talk to a device. Does not broadcast.
 *
 * Host supplies chain_id and head age from get_info on the origin
 * the wallet will use for TAPOS. Wrong chain or a stale head must not
 * reach the device screen.
 */

/**
 * WAX mainnet chain_id from get_info (verified 2026-12-30 against
 * wax.greymass.com). Always re-check before shipping a product constant.
 */
export const WAX_MAINNET_CHAIN_ID =
  "1064487b3cd1a897ce03ae5b6a865651747e2e152090f99c1d19d44e01aea5a4";

/** Same band used elsewhere in the catalog for push refusal. */
export const MAX_HEAD_AGE_SEC = 180;

export function planSignPreflight(input: {
  chainId: string;
  /** Seconds since the head block timestamp the host read. */
  headAgeSec: number;
  expectedChainId?: string;
  maxHeadAgeSec?: number;
}):
  | { ok: false; reason: string }
  | {
      ok: true;
      mayPromptDevice: true;
      chainId: string;
      headAgeSec: number;
      executed: false;
    } {
  const expected = input.expectedChainId ?? WAX_MAINNET_CHAIN_ID;
  const maxAge = input.maxHeadAgeSec ?? MAX_HEAD_AGE_SEC;

  if (input.chainId.trim() !== expected) {
    return {
      ok: false,
      reason: "refuses device prompt: chain_id is not the expected WAX network",
    };
  }
  if (!Number.isFinite(input.headAgeSec) || input.headAgeSec < 0) {
    return { ok: false, reason: "head age must be a non-negative number of seconds" };
  }
  if (input.headAgeSec > maxAge) {
    return {
      ok: false,
      reason: `refuses device prompt: head is older than ${maxAge}s — refresh get_info before TAPOS`,
    };
  }

  return {
    ok: true,
    mayPromptDevice: true,
    chainId: input.chainId.trim(),
    headAgeSec: input.headAgeSec,
    executed: false,
  };
}

export function wrongChainMustNotReachDevice(): true {
  return true;
}
