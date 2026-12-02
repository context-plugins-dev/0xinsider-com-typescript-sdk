import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exactDecimal10XinsiderComTradersApiInternalSchema,
  exactDecimal10XinsiderComTradersApiSchema,
  type ExactDecimal10XinsiderComTradersApi,
} from "./exact-decimal10-xinsider-com-traders-api.js";

/** Additive lossless counterpart to `total_volume`, present exactly when it is. */
export type TraderStatsExact2 = {
  /**
   * stats.total_volume as an exact decimal: the sports and esports USD volume, the sum of every
   * stored trade day's `trader_trade_daily_rollups.in_scope_volume_total` (#29830). Polymarket's
   * full-history wallet-wide user volume before 2026-10-27.
   */
  totalVolume: ExactDecimal10XinsiderComTradersApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderStatsExact2Properties: s.Shape<TraderStatsExact2> = {
  totalVolume: exactDecimal10XinsiderComTradersApiInternalSchema,
  _keysMap: {
    totalVolume: "total_volume",
  },
};

export const traderStatsExact2InternalSchema: Schema<TraderStatsExact2> = s.object<TraderStatsExact2>(
  traderStatsExact2Properties,
  { additionalProperties: s.json() },
);

export const traderStatsExact2Schema: Schema<TraderStatsExact2> = s.lazySchema(() =>
  s.object<TraderStatsExact2>(
    {
      ...traderStatsExact2Properties,
      totalVolume: exactDecimal10XinsiderComTradersApiSchema,
    },
    { additionalProperties: s.json() },
  ),
);
