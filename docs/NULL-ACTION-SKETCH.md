# eosio.null::nonce sketch

> **Trust:** `educational-reference`. `src/nullAction.ts` does not broadcast.

| Rule | Behavior |
| --- | --- |
| Note | One line, ≤ 120 UTF-8 bytes (`note.ts`) |
| Default `data` | `{}` until ABI confirmed |
| Invented keys without `abiReChecked: true` | **Refused** |
| Room tags | Client filter only |

```ts
const sketch = buildNullNonceSketch({
  actor: "alice",
  text: "gm",
});
// sketch.actions[0] → { account: "eosio.null", name: "nonce", data: {} }
```

After a live `get_abi` confirms field names:

```ts
buildNullNonceSketch({
  actor: "alice",
  text: "gm",
  abiReChecked: true,
  abiConfirmedData: { /* only keys from ABI */ },
});
```

## What this page will not claim

- That eosio.null defines a chat protocol.
- Ordered, moderated, or free messaging.
- A stable ABI field list without re-checking origins.
- A broadcast from this repository.
