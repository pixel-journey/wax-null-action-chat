import { describe, expect, it } from "vitest";
import {
  NULL_ACCOUNT,
  NULL_ACTION_NAME,
  buildNullNonceSketch,
  nullActionIsNotChat,
} from "./nullAction";

describe("nullAction", () => {
  it("builds sketch with empty data until ABI confirmed", () => {
    const built = buildNullNonceSketch({
      actor: "alice",
      text: "  gm  ",
    });
    expect(built.ok).toBe(true);
    if (built.ok) {
      expect(built.actions[0].account).toBe(NULL_ACCOUNT);
      expect(built.actions[0].name).toBe(NULL_ACTION_NAME);
      expect(built.actions[0].data).toEqual({});
      expect(built.noteText).toBe("gm");
      expect(built.executed).toBe(false);
    }

    expect(
      buildNullNonceSketch({
        actor: "alice",
        text: "gm",
        abiConfirmedData: { invented: true },
      }).ok
    ).toBe(false);

    const confirmed = buildNullNonceSketch({
      actor: "alice",
      text: "gm",
      abiReChecked: true,
      abiConfirmedData: { payload: "gm" },
    });
    expect(confirmed.ok).toBe(true);
    if (confirmed.ok) {
      expect(confirmed.actions[0].data).toEqual({ payload: "gm" });
    }

    expect(nullActionIsNotChat()).toBe(true);
  });
});
