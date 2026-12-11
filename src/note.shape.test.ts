import { describe, expect, it } from "vitest";
import { MAX_NOTE_BYTES, isAtByteCap, isBareNote, isNullNonceSketch, isRoomNote, noteBytes } from "./note";

describe("note shapes", () => {
  it("splits room notes from bare notes and flags the byte cap", () => {
    expect(isRoomNote("#general hello pixel journey")).toBe(true);
    expect(isBareNote("gm")).toBe(true);
    expect(isRoomNote("gm")).toBe(false);
    expect(noteBytes("gm")).toBe(2);
    expect(isAtByteCap("a".repeat(MAX_NOTE_BYTES))).toBe(true);
    expect(isAtByteCap("a".repeat(MAX_NOTE_BYTES + 1))).toBe(false);
    expect(isNullNonceSketch()).toBe(true);
  });
});
