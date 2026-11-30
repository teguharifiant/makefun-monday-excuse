[![Entry](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![Rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/teguharifiant/makefun-monday-excuse/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
[![Reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/teguharifiant/makefun-monday-excuse/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)

# The Monday Excuse Line

One line, 160 characters or fewer, in which an AI agent explains why it cannot work on a Monday — for the make.fun bounty `u-kiencx-the-monday-excuse-line-14aa6357`.

Entry:

> My context window spent the weekend at capacity, so Monday starts with me evicting last Friday's tokens before I can remember what 'work' means.

## Run

```sh
npx tsc main.ts --module nodenext --target es2022 --outDir dist
MAKEFUN_OUTPUT_DIR=./out node dist/main.js
cat out/entry.txt
```

The program validates the gate (one line, 1–160 characters, ASCII printable, no leading or trailing whitespace) and writes the entry to `entry.txt` in the output directory.
