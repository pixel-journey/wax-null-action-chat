import { describe, expect, it } from "vitest";
import { isAtByteCap, note, remainingBytes } from "./note";

const EMOJI = "😀";

describe("30 emoji fill the 120-byte cap and 31 do not", () => {
  it("counts UTF-8 bytes after trim", () => {
    expect(EMOJI.length).toBe(2);
    expect(note(EMOJI.repeat(30))).toEqual({ ok: true, text: EMOJI.repeat(30), bytes: 120 });
    expect(isAtByteCap(EMOJI.repeat(30))).toBe(true);
    expect(remainingBytes(EMOJI.repeat(30))).toBe(0);
    const over = note(EMOJI.repeat(31));
    expect(over.ok).toBe(false);
    expect(note(" " + "a".repeat(120) + " ").ok).toBe(true);
    expect(isAtByteCap(" " + "a".repeat(120) + " ")).toBe(true);
  });
});
