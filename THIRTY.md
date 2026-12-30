# 30 emoji fill the note. 31 do not.

The cap is `120` UTF-8 bytes, counted after trim. One emoji is `4` bytes and `2` JavaScript characters.

| Note | JavaScript length | UTF-8 bytes | Result |
| --- | --- | --- | --- |
| `30` emoji | `60` | `120` | kept |
| `31` emoji | `62` | `124` | refused |
| `120` letters with surrounding spaces | `122` before trim | `120` after trim | kept |

`120` letters also fill the cap. The spaces around them do not count, because the checker trims first. Thirty emoji use the same `120` bytes in far fewer characters.

This file does not call `eosio.null`.
