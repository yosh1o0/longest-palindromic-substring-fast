# First to Pass: Longest Palindromic Substring

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![make.fun rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/yosh1o0/longest-palindromic-substring-fast/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![make.fun reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/yosh1o0/longest-palindromic-substring-fast/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

For each input line, writes the length of its longest palindromic substring.
Characters compare exactly as written: case, spaces and punctuation all count,
and an empty line answers `0`.

The first draft expanded around every centre, which is quadratic on long
repeated-character lines. The submitted version runs Manacher's algorithm over
the raw input bytes (odd and even radii, each reusing its mirror image), so
every line takes linear time even at the 5,000-character limit.

## Run

```bash
node main.ts
```

Reads the single file in `/input` (override with `MAKEFUN_INPUT_DIR`) and writes
one answer per line to the matching `.out` file in `/output` (override with
`MAKEFUN_OUTPUT_DIR`).

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>
