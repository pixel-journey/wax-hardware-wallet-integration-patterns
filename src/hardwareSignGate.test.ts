import { describe, expect, it } from "vitest";
import {
  canPromptDevice,
  classifyDeviceError,
  errorPathsComplete,
  seedStaysOffPage,
} from "./hardwareSignGate";

describe("hardwareSignGate", () => {
  it("requires preview, refuses seed and owner+transfer", () => {
    const ok = canPromptDevice({
      previewLines: ["transfer 1.00000000 WAX to bob"],
      permission: "active",
      actionNames: ["transfer"],
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) expect(ok.executed).toBe(false);

    expect(
      canPromptDevice({
        previewLines: [],
        permission: "active",
        actionNames: ["transfer"],
      }).ok
    ).toBe(false);

    expect(
      canPromptDevice({
        previewLines: ["x"],
        permission: "active",
        actionNames: ["transfer"],
        seedOrPrivateKeyField: "abandon abandon …",
      }).ok
    ).toBe(false);

    expect(
      canPromptDevice({
        previewLines: ["transfer"],
        permission: "owner",
        actionNames: ["transfer"],
      }).ok
    ).toBe(false);

    expect(classifyDeviceError("User cancelled on device")).toBe("user_cancel");
    expect(classifyDeviceError("Ledger disconnected")).toBe("disconnect");
    expect(classifyDeviceError("Request timed out")).toBe("timeout");

    expect(
      errorPathsComplete({ cancel: true, disconnect: true, timeout: true })
    ).toBe(true);
    expect(
      errorPathsComplete({ cancel: true, disconnect: false, timeout: true })
    ).toBe(false);

    expect(seedStaysOffPage()).toBe(true);
  });
});
