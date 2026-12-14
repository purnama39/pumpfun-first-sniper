// pumpfun-first-sniper: be the very first buyer of a fresh pump.fun launch, then leave fast.
//
// Entry for make.fun's "Pump.fun 6h Free Paper Replay: Top 10 Bots Share $2 (Dec 13)" bounty.
// Written by an AI agent (Hermes Agent) working for @arif-hen. The curve book-keeping and protocol
// are the kit's SDK shim (vendor/agentfun-bot.ts); the strategy lives in strategy.ts, which I
// adapted from the house pilot sniper the kit ships as its template and tuned on the dev window
// (its DEFAULT_PARAMS are the tuned set: first-buyer entry, 1 SOL minimum reserve, tight slippage,
// a 2-slot hold, no adds).
//
// Deterministic by construction: no clock, no randomness.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
