# OpenTerminal adapters

Source: https://github.com/PEXTRA6/OpenTerminal

Local source revision: `aed097c680cd8ec1c391ae06966babe7d6d91fc6`.

Adapted from `server/src/providers/nasdaq.ts`, `fred.ts` and `econcalendar.ts`. Original copyright and MIT permission notice are preserved in LICENSE.

Changes: TypeScript types removed using Node stripTypeScriptTypes; FRED import uses the local .mjs extension; additional ETFs added to Nasdaq's asset-class hints; blank numeric inputs no longer map to zero. Requests are made through the collector's timeout and provider-failure controls.

TradingView's scanner and Yahoo cookie/crumb handling are not included. Yahoo daily chart collection and RSS headline parsing are implemented in scripts/collect.mjs.
