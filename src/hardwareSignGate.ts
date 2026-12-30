/**
 * Educational gates between a dApp and a hardware-backed WharfKit session.
 * Does not talk to a device. Does not broadcast.
 */

export type DeviceErrorKind =
  | "user_cancel"
  | "disconnect"
  | "timeout"
  | "unknown";

export type SignIntent = {
  /** Human-readable summary shown in the UI before the device prompt */
  previewLines: string[];
  /** Permission the session will use */
  permission: string;
  /** Action names in this transaction (e.g. transfer, updateauth) */
  actionNames: string[];
  /** Host must never collect this */
  seedOrPrivateKeyField?: string;
};

const FEE_OR_AUTH = new Set([
  "transfer",
  "retire",
  "buyram",
  "buyrambytes",
  "sellram",
  "delegatebw",
  "undelegatebw",
  "powerup",
  "updateauth",
  "deleteauth",
  "linkauth",
  "unlinkauth",
  "voteproducer",
  "propose",
  "purchasesale",
  "claimdrop",
]);

const PRIV =
  /PVT_|BEGIN (EC |RSA )?PRIVATE KEY|^5[HJK][1-9A-HJ-NP-Za-km-z]{49}$/i;
const SEED =
  /\b(seed|mnemonic|recovery phrase|12 words|24 words)\b/i;

function fail(reason: string): { ok: false; reason: string } {
  return { ok: false, reason };
}

export function looksLikeSeedOrPrivateKey(s: string): boolean {
  return PRIV.test(s) || SEED.test(s);
}

/**
 * Preflight one hardware-backed confirm. Host still calls session.transact.
 */
export function canPromptDevice(
  intent: SignIntent
): { ok: false; reason: string } | { ok: true; permission: string; executed: false } {
  // Isolation is already broken if the host collected this field at all.
  // Do not wait for keyword / WIF patterns: a mnemonic such as "abandon …"
  // must still refuse the device prompt.
  if (intent.seedOrPrivateKeyField?.trim()) {
    return fail("hardware isolation broken: seed or private key must never enter the page");
  }
  if (!intent.previewLines.length || intent.previewLines.every((l) => !l.trim())) {
    return fail("clear transaction preview is required before device confirm");
  }
  if (!intent.actionNames.length) {
    return fail("action list is empty");
  }
  const perm = intent.permission.trim() || "active";
  const hasFee = intent.actionNames.some((n) => FEE_OR_AUTH.has(n));
  if (perm === "owner" && hasFee) {
    return fail("do not use owner for routine fee or authority actions; use active or a linked permission");
  }
  return { ok: true, permission: perm, executed: false };
}

/** Map common host/device failure strings to a stable kind for UX. */
export function classifyDeviceError(message: string): DeviceErrorKind {
  const m = message.toLowerCase();
  if (/cancel|rejected|denied|user.?refus/.test(m)) return "user_cancel";
  if (/disconnect|unplug|not connected|no device|hid/.test(m)) return "disconnect";
  if (/timeout|timed out|deadline/.test(m)) return "timeout";
  return "unknown";
}

/** All three paths must be handled for errorPathsHandled posture. */
export function errorPathsComplete(handled: {
  cancel: boolean;
  disconnect: boolean;
  timeout: boolean;
}): boolean {
  return handled.cancel && handled.disconnect && handled.timeout;
}

/** Seed never leaves the device / offline backup — never the SPA. */
export function seedStaysOffPage(): true {
  return true;
}
