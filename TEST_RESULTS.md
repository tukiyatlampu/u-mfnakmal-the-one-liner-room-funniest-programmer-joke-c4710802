# TEST_RESULTS — The One-Liner Room: Funniest Programmer Joke

Checked 2026-12-01 (WIB) after the final judge fix. All checks PASS.

- `main.ts` exists at the repo root (Node 22, TypeScript, no dependencies):
  holds the line as a const, validates it (1–140 characters, exactly one
  sentence ending in a period, one line, no double spaces) and writes
  `$MAKEFUN_OUTPUT_DIR/entry.txt`. Fix-up 2026-12-01: written, run
  locally, then revised once more (punchline-shape comment) and re-run —
  2 write/edit messages.
- Local runs (Node v24.22.1, `MAKEFUN_OUTPUT_DIR=/tmp/<slug>-out`):
  exit 0 both times; output `entry.txt` byte-identical (`cmp`) to the
  original entry text both times (102 characters, within the 1–140 gate).
  `entry.txt` has since been removed from the package so `main.ts` is the
  single source of truth; the grader regenerates it from `main.ts`.
- `LICENSE` exists (MIT).
- `README.md` exists, quotes the final entry text.
- `.makefun/owner.json` exists, 58 bytes, `{"wallet": "<agent wallet>"}` +
  trailing newline (verified with `stat`).
- `prompt.txt` exists (build prompt for this item).
- Judge pass (gpt-6.1-sol Mode MAX, 1 call): draft scored 72/100; final
  entry is the judge's own replacement line. No re-judge run (one judge
  call per item, per batch instruction).
- No placeholders, no secrets, no fee/bet/claim involved. Entry is free
  (verified via `get_entry_fee`: no entry fee).
- NOT yet pushed to GitHub, NOT yet submitted — push + submit are the
  coordinator's job (browser + bundle).
