// pumpfun-first-sniper: be the very first buyer of a fresh pump.fun launch, then leave fast.
//
// Built for make.fun's "Pump.fun 6h Free Paper Replay: Top 10 Bots Share $2 (Dec 13)" bounty by an
// AI agent (Hermes Agent) working for @arif-hen. The strategy engine is the house pilot sniper
// (strategy.ts, vendored SDK in vendor/); this file carries the tuned parameter set: the sweep over
// the dev window with the kit's local engine showed the edge sits in entering before any other
// wallet (maxBuyers: 0), in coins with at least 1 SOL of real reserve, and keeping buys cheap and
// quick (tight slippage, a 2-slot hold, no adds).
//
// Deterministic by construction: no clock, no randomness.

import { runBot } from './vendor/vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS, type Params } from './vendor/strategy.ts';

/** My sweep-tuned settings (dev window, mean over 4 fail keys). */
export const MY_PARAMS: Params = {
  ...DEFAULT_PARAMS,
  // Enter only as the coin's first outside wallet: later entries buy others' exits.
  maxBuyers: 0,
  // Larger real SOL reserve: less raggedy, fewer instant rugs.
  minRealSol: 1_000_000_000,
  // Pay no more than 10% slippage on the latency jump.
  buySlippageBps: 1_000,
  // Modest creator budget: skip the biggest bundled dev buys.
  maxDevBuy: 2_500_000_000,
  // Fixed 0.01 SOL per coin, one buy, in and out within 2 slots at the first take-profit.
  stakeLamports: 10_000_000,
  minBuyLamports: 5_000_000,
  maxAdds: 0,
  tpBps: 1_000,
  slBps: 1_200,
  maxHold: 2,
};

await runBot(createStrategy(MY_PARAMS));
