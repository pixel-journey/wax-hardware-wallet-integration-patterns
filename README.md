# Hardware readiness is five booleans — not a Ledger driver

> **Trust:** `educational-reference`  
> **Course:** [EDUCATION.md](EDUCATION.md) · sign gate [docs/HARDWARE-SIGN.md](docs/HARDWARE-SIGN.md) · chain preflight [docs/SIGN-PREFLIGHT.md](docs/SIGN-PREFLIGHT.md)

**One-sentence goal:** Score whether a seed stays off the page, owner is not the daily key, the preview is clear, a second recovery path exists, and cancel / disconnect / timeout are all handled.

**Code under test:** `npm test`. Does not talk to a device. **Never paste a seed.**

`canPromptDevice` refuses empty previews, seed/private-key fields, and **owner** used for routine fee/auth actions. `classifyDeviceError` stabilizes cancel / disconnect / timeout UX. `planSignPreflight` refuses a **wrong chain_id** or a head older than **180** s before the device is prompted.

Official: [WAX permissions](https://docs.wax.io/build/core-concepts/permissions) · [WharfKit](https://wharfkit.com/).

## What is true (executed)

| Rule | Result |
| --- | --- |
| All five flags true | score 100, pitfall `ok` |
| All five false | score 0 |
| Seed typed into the browser | `seed-in-browser` high |
| Empty drill | score 0 |
| Cancel only | error paths not handled |
| Cancel + disconnect + timeout | error paths handled |
| Empty preview before device | **Refused** |
| Wrong chain_id / stale head | **Refused** before prompt |

## Related

- [social recovery](https://github.com/pixel-journey/wax-social-recovery-and-key-backup-tools) — the second path this checklist asks for
- [rotation](https://github.com/pixel-journey/wax-safe-key-rotation-assistant)
- [session keys](https://github.com/pixel-journey/wax-wharfkit-session-keys-and-linked-permissions)
- [eosio.msig builder](https://github.com/pixel-journey/wax-multi-sig-proposal-builder-and-simulator)
- [auditor](https://github.com/pixel-journey/wax-account-permission-auditor)
- [endpoint failover](https://github.com/pixel-journey/wax-public-endpoint-failover) — origin health + chain_id

```bash
npm test
```

MIT — Pixel Journey
