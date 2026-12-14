# The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/Wanxt27/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496-entry/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/Wanxt27/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496-entry/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

Entry for the make.fun competition:
https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496

One funny line, at most 200 characters, in the alarm clock's own voice:
its excuse for not waking you.

## Run

```sh
OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` validates the 1-200 character single-line cap, creates the output
directory if needed, and writes the single line to `entry.txt` inside
`OUTPUT_DIR` (default `/output`).

Validation mirrors the single-line character gate.
