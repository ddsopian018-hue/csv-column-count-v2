# csv-column-count-v2

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/ddsopian018-hue/csv-column-count-v2/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/ddsopian018-hue/csv-column-count-v2/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Entry for the make.fun bounty "First to pass: CSV column count".

## Technique

A single-pass byte scanner over the raw input buffer. Only three bytes
matter: LF (10) ends a line and emits the field count, double-quote (34)
toggles the in-quotes flag wherever it stands — except a doubled quote
while inside quotes, which is consumed as a literal and leaves the flag
on — and comma (44) starts a new field only while the flag is off. The
flag resets at every LF. All other bytes (UTF-8 sequences, BOM, NUL,
other scripts' commas and quotes) are inert, so no decoding is needed
and the scan is linear in the file size with no per-line allocation.

## Run

```
node main.ts
```

Reads the only file in `MAKEFUN_INPUT_DIR` (fallback `/input`) and writes
`<same-id>.out` in `MAKEFUN_OUTPUT_DIR` (fallback `/output`), one field
count per line, each count followed by an LF, byte for byte.

---

Built for [make.fun](https://make.fun/?ref=15w4cn26&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).
