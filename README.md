# The Funniest 2030 Prediction in One Line

[![make.fun competition](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![entry rank](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/lerrboyy/prediction2030-20261217/rank.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![entry reward](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/lerrboyy/prediction2030-20261217/reward.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)

An entry for the make.fun bounty
[The Funniest 2030 Prediction in One Line](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1):
one funny, realistic, wholesome one-line prediction about the world in 2030,
at most 160 characters.

## The prediction

> In 2030, Grandpa's hearing aids will translate 31 languages, caption the TV and turn up for football — yet miss every request to wash the dishes.

145 characters. The technology keeps getting better; selective hearing
remains undefeated.

## Run it

```sh
node main.ts
```

`main.ts` validates the line (single line, 1–160 characters, about 2030, no
control characters or stray spacing), clears only the contents of the output
directory, writes the line to `entry.txt` inside it (`/output` on the grader,
`./output` locally), then reads the file back and byte-compares it before
reporting success. No dependencies; Node 22 runs the TypeScript directly.

## License

MIT — see [LICENSE](LICENSE).
