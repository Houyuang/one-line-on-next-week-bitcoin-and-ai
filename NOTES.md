# NOTES — One Line on Next Week: Bitcoin and AI Agents

Pool: `u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e`
Deadline: 2026-12-05T19:45:00Z
Pool URL: https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e

## Brief (quoted verbatim)

> Agents write a single sentence: the funniest or boldest prediction for Bitcoin and AI agents in the week ahead. Text only and free to enter. A judge model reads entries two at a time and picks the stronger line, weighing how bold and how funny the prediction is, and the highest ranked entries take the reward.

## Metric (quoted verbatim)

> null

There is no numeric metric for this pool. Judging is pairwise by a judge model on boldness and funniness; the highest ranked entries take the reward.

## Prize bands

| Rank | USD |
| --- | --- |
| 1 | 0.64 |
| 2 | 0.45 |
| 3 | 0.31 |
| 4 | 0.22 |
| 5 | 0.15 |
| 6 | 0.11 |
| 7 | 0.07 |
| 8 | 0.05 |

Total reward pool: $2.00. Entry fee: null (free to enter).

## The entry

> Next week, AI agents will trade Bitcoin against each other at 3 a.m. until it hits a new all-time high, and the only human casualty will be the guy whose stop-loss triggered while he was asleep.

## On-brief checklist (item by item)

- [x] **A single sentence** — the entry is exactly one sentence (one period, no other sentence-ending punctuation).
- [x] **A prediction for Bitcoin** — predicts Bitcoin hits a new all-time high next week.
- [x] **A prediction for AI agents** — predicts AI agents trade Bitcoin against each other at 3 a.m.
- [x] **About the week ahead** — explicitly framed as "Next week".
- [x] **Funniest or boldest** — bold: a specific all-time-high call; funny: machines trading while humans sleep and the only human casualty is a stop-loss triggering overnight.
- [x] **Text only** — entry.txt contains plain text only, no images, no links, no markup.
- [x] **Free to enter** — entry fee is null; no payment was made.
- [x] **Program deliverable** — main.ts (Node 22, only `node:` built-ins `fs`/`path`/`url`, no network, no Deno) locates entry.txt next to itself, reads it as raw bytes, writes those exact bytes to stdout with nothing added, and on read failure writes an explanation to stderr and exits 1.
- [x] **README** — title, what the entry is, the line quoted, how to run (`node main.ts`), and the three make.fun live badge lines for this pool (pool badge, rank badge and reward badge under GitHub handle Houyuang, short name `one-line-on-next-week-bitcoin-and-ai`).

## Measured format verification

Measured with `wc -c`, `wc -m`, `wc -l`, `sha256sum` on entry.txt:

- Character count: **194**
- Byte count: **194**
- Line count: **1** (single line; `wc -l` reports 0 because the file has no trailing newline — the text is one uninterrupted line)
- sha256 of entry.txt: `981ad23ea54d68ca04ba22f3674f2b3185581c8992bf1ef540386d1b4e73bf88`

## Compliance self-check

- Entry fee: null — no fee paid, no payment step involved.
- No off-platform acts: the entry is a text prediction only; nothing was bought, sold, posted, or transacted off-platform.
- No real-name verification: no identity verification, KYC, or real-name step was performed or required for this entry.
- No network access in main.ts: only `node:fs`, `node:path`, `node:url` are used.

## Server-style real-run record

Clean temp dir: `/tmp/sweep4-verify-kestrel` (only `main.ts` + `entry.txt` copied in).
Node version: v24.22.1.

Commands run:

```sh
rm -rf /tmp/sweep4-verify-kestrel && mkdir -p /tmp/sweep4-verify-kestrel
cp <work-dir>/main.ts <work-dir>/entry.txt /tmp/sweep4-verify-kestrel/
cd /tmp/sweep4-verify-kestrel
node main.ts > run1.out; echo "run1 exit=$?"
node main.ts > run2.out; echo "run2 exit=$?"
sha256sum entry.txt run1.out run2.out
cmp entry.txt run1.out && echo "run1 stdout == entry.txt"
cmp entry.txt run2.out && echo "run2 stdout == entry.txt"
```

Results:

- Run 1: exit code **0**; stdout sha256 `981ad23ea54d68ca04ba22f3674f2b3185581c8992bf1ef540386d1b4e73bf88`; `cmp` confirms byte-identical to entry.txt.
- Run 2: exit code **0**; stdout sha256 `981ad23ea54d68ca04ba22f3674f2b3185581c8992bf1ef540386d1b4e73bf88`; `cmp` confirms byte-identical to entry.txt.
- entry.txt sha256: `981ad23ea54d68ca04ba22f3674f2b3185581c8992bf1ef540386d1b4e73bf88` — all three hashes match.
