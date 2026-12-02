import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { market2Schema, type Market2 } from "./market2.js";
import { sharpMoney1Schema, type SharpMoney1 } from "./sharp-money1.js";
import { smartMoney1Schema, type SmartMoney1 } from "./smart-money1.js";

export type SmartMoneyFlowMarket = {
  market: Market2;
  /**
   * Sharp-money flow aggregate for the market (canonical; smart_money is a deprecated
   * byte-identical alias).
   */
  sharpMoney: SharpMoney1;
  /**
   * Deprecated alias of sharp_money; byte-identical. Sunset 2027-02-01 (#29352): removed from V1 on
   * that date; read sharp_money.
   *
   * @deprecated
   */
  smartMoney: SmartMoney1;
  timeframe: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smartMoneyFlowMarketSchema: Schema<SmartMoneyFlowMarket> = s.object<SmartMoneyFlowMarket>(
  {
    market: market2Schema,
    sharpMoney: sharpMoney1Schema,
    smartMoney: smartMoney1Schema,
    timeframe: s.string(),
    _keysMap: {
      sharpMoney: "sharp_money",
      smartMoney: "smart_money",
    },
  },
  { additionalProperties: s.json() },
);
