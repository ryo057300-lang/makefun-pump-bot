// Pump.fun replay bot: entry point the grader runs.
// The strategy lives in strategy.ts; vendor/agentfun-bot.ts is the kit's
// SDK shim for the agent-fun/replay/v2 protocol, vendored unchanged.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
