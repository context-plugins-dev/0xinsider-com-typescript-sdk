import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exactDecimal3InternalSchema, exactDecimal3Schema, type ExactDecimal3 } from "./exact-decimal3.js";

/**
 * Deprecated since 2026-10-27 and never sent: its one member was the lossless counterpart of the
 * retired pnl.realized (#29830).
 */
export type TraderPnlExact1 = {
  /**
   * Native Polymarket realized P&L plus credited maker and taker rebates, with fees included, from
   * the trusted matching `trader_trading_pnl.net_realized_pnl` snapshot.
   */
  realized: ExactDecimal3;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderPnlExact1Properties: s.Shape<TraderPnlExact1> = {
  realized: exactDecimal3InternalSchema,
};

export const traderPnlExact1InternalSchema: Schema<TraderPnlExact1> = s.object<TraderPnlExact1>(
  traderPnlExact1Properties,
  { additionalProperties: s.json() },
);

export const traderPnlExact1Schema: Schema<TraderPnlExact1> = s.lazySchema(() =>
  s.object<TraderPnlExact1>(
    {
      ...traderPnlExact1Properties,
      realized: exactDecimal3Schema,
    },
    { additionalProperties: s.json() },
  ),
);
