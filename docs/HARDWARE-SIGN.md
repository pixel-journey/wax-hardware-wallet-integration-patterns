# Hardware-backed signing gate

> **Trust:** `educational-reference`. `src/hardwareSignGate.ts` does not talk to a device.

| Rule | Result |
| --- | --- |
| Seed / private key field on the page | **Refused** — isolation is already broken |
| Empty preview | **Refused** — no blind confirms |
| `permission: owner` + fee/auth action | **Refused** — use `active` or a linked permission |
| `canPromptDevice` success | `executed: false` until the host `session.transact` |

## Device error UX

`classifyDeviceError` maps host strings to:

| Kind | User-facing posture |
| --- | --- |
| `user_cancel` | Safe — do not retry in a tight loop |
| `disconnect` | Re-plug / unlock, then one retry |
| `timeout` | Increase wait; do not re-prompt without a new preview |
| `unknown` | Log and offer support path |

`errorPathsComplete` is true only when cancel, disconnect, and timeout are all handled — the same three flags as the readiness checklist.

## Host order

1. Build unsigned actions (token / market / authority labs).
2. Show **preview lines** that match what the device will display as closely as possible.
3. `canPromptDevice` — refuse seed and owner misuse.
4. `session.transact` via Anchor / Ledger plugin ([`src/wharf/sessionFactory.ts`](../src/wharf/sessionFactory.ts)).
5. On failure, classify and stop auto-looping fee actions (offline queue sign gate).

WharfKit: [wharfkit.com](https://wharfkit.com/). Optional Ledger plugin is peer-dependent.

## What this page will not claim

- Live USB/HID connectivity from this repository.
- That every Ledger firmware shows the same preview strings as the SPA.
- A seed backup form (out of scope by design).
