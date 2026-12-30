/**
 * Educational eosio.null::nonce action sketch.
 * Does not invent ABI field names. Does not broadcast.
 *
 * On 2026-10-21 public get_abi for eosio.null returned no structs on several
 * WAX origins. Host must re-read the live ABI before packing real data keys.
 */

import { note, MAX_NOTE_BYTES } from "./note";

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

export const NULL_ACCOUNT = "eosio.null" as const;
export const NULL_ACTION_NAME = "nonce" as const;

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

/**
 * Build an educational sketch. Data is intentionally empty until the host
 * supplies an ABI-confirmed key map via `abiConfirmedData`.
 */
export function buildNullNonceSketch(input: {
  actor: string;
  /** Validated one-line note (client convention only) */
  text: string;
  permission?: string;
  /**
   * Only pass this after get_abi confirms the field names.
   * Passing invented keys without confirmation is refused.
   */
  abiConfirmedData?: Record<string, unknown>;
  abiReChecked?: boolean;
}):
  | { ok: false; reason: string }
  | {
      ok: true;
      actions: ChainAction[];
      executed: false;
      notes: string[];
      noteText: string;
      noteBytes: number;
    } {
  if (!NAME.test(input.actor)) {
    return { ok: false, reason: "actor must be an Antelope name" };
  }
  const n = note(input.text);
  if (!n.ok) return n;

  if (input.abiConfirmedData && input.abiReChecked !== true) {
    return {
      ok: false,
      reason: "abiConfirmedData requires abiReChecked: true after live get_abi",
    };
  }

  const data =
    input.abiReChecked === true && input.abiConfirmedData
      ? { ...input.abiConfirmedData }
      : {};

  return {
    ok: true,
    executed: false,
    noteText: n.text,
    noteBytes: n.bytes,
    notes: [
      `Client note is ≤ ${MAX_NOTE_BYTES} UTF-8 bytes and one line.`,
      "Room tags (#general body) are a client filter convention, not an on-chain standard.",
      "Re-read eosio.null ABI before inventing data keys.",
      "Null actions are not free, moderated, or ordered chat.",
    ],
    actions: [
      {
        account: NULL_ACCOUNT,
        name: NULL_ACTION_NAME,
        authorization: [
          {
            actor: input.actor,
            permission: input.permission ?? "active",
          },
        ],
        data,
      },
    ],
  };
}

export function nullActionIsNotChat(): true {
  return true;
}
