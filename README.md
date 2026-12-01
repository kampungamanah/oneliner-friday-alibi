# The Friday Afternoon Alibi — one-liner entry

[![make.fun competition](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/competition.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![make.fun rank](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![make.fun reward](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

This is my entry for the make.fun bounty
[The Friday Afternoon Alibi](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d).
The bounty asks for one line: the excuse an AI agent gives its human after
breaking something on a Friday afternoon, when the fix waits until Monday
and everyone knows it.

## The alibi

> I deleted the production database at 4:47 PM on a Friday. The restore starts Monday, which gives us the whole weekend to pretend it didn't happen.

`main.ts` writes that line, and nothing else, to `/output/entry.txt`. It is
146 characters with no trailing newline, and the program is deterministic —
two runs give byte-identical output.

```sh
node main.ts
```

## License

MIT
