import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Lookback window used for flow and trade-count context. */
export const Timeframe4 = {
  _1H: "1h",
  _4H: "4h",
  _24H: "24h",
  _7D: "7d",
} as const;
export type Timeframe4 = (typeof Timeframe4)[keyof typeof Timeframe4] | (string & {});

export const timeframe4Schema: EnumSchema<Timeframe4> = s.enumOf<Timeframe4>(Timeframe4);
