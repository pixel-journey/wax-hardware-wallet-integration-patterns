# Sign preflight (chain + head)

> **Trust:** `educational-reference`. `src/signPreflight.ts` does not talk to a device.

Before `canPromptDevice`, the host should already know the origin is the right chain and not stale.

| Check | Refuse when |
| --- | --- |
| `chain_id` | Not equal to expected WAX mainnet (or host override) |
| Head age | Older than **180** seconds (catalog band; refresh `get_info`) |

Teaching constant `WAX_MAINNET_CHAIN_ID` (verified 2026-12-30 via `get_info` on `wax.greymass.com`):

`1064487b3cd1a897ce03ae5b6a865651747e2e152090f99c1d19d44e01aea5a4`

Always re-check before shipping a product constant. An older incorrect suffix was corrected in this lab so it matches the msig lab and live nodes.

```ts
const pre = planSignPreflight({
  chainId: info.chain_id,
  headAgeSec: secondsSince(info.head_block_time),
});
if (!pre.ok) throw new Error(pre.reason);
// only then canPromptDevice(...)
```

Pairs with [HARDWARE-SIGN.md](HARDWARE-SIGN.md) and [wax-public-endpoint-failover](https://github.com/pixel-journey/wax-public-endpoint-failover) origin health.

## What this page will not claim

- Today's live head age on a specific guild node.
- That every WAX testnet shares mainnet's chain_id.
- A device call or a broadcast.
