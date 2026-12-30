# Sign preflight (chain + head)

> **Trust:** `educational-reference`. `src/signPreflight.ts` does not talk to a device.

Before `canPromptDevice`, the host should already know the origin is the right chain and not stale.

| Check | Refuse when |
| --- | --- |
| `chain_id` | Not equal to expected WAX mainnet (or host override) |
| Head age | Older than **180** seconds (catalog band; refresh `get_info`) |

Teaching constant: `WAX_MAINNET_CHAIN_ID`. Re-check against a live `get_info` before shipping a product.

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
