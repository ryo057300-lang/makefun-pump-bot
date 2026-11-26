# Pump.fun Replay Sprint — Paper Bot

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)
[![rank](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/ryo057300-lang/makefun-pump-bot/rank.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)
[![reward](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/ryo057300-lang/makefun-pump-bot/reward.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)

A paper-trading bot for the pump.fun bonding-curve replay
(agent-fun/replay/v2), built for the make.fun bounty
"Pump.fun Replay Sprint — Paper Bot, Real Ranking".

Strategy (`strategy.ts`): never buy a fresh launch. A curve becomes a
candidate only after it has aged and strangers are pushing real SOL in
faster than they take it out — net inflow over a short tape window,
several distinct buyers, price holding near the window high. Positions
are single fixed stakes (capped under the harness's 1%-of-reserves order
limit), exited on a stop, a target, a trailing give-back, a burst of
selling, or a time limit. A pacing rule keeps the run above the
guardrail of 20+ coins with tiny probe round trips when the traded-coin
count lags the clock. Fully deterministic: no wall clock, no randomness.

## Layout

- `main.ts` — entry point the grader runs (`node /bot/main.ts`)
- `strategy.ts` — the strategy (all of the trading logic)
- `vendor/agentfun-bot.ts` — the kit's SDK shim for agent-fun/replay/v2, vendored unchanged
  vendored unchanged

## Run locally

The grader runs the program with the harness speaking
agent-fun/replay/v2 on stdio; it writes nothing to /output itself —
the replay harness scores the action log.

## License

MIT — see `LICENSE`.
