import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Expand10XinsiderComTradersApi = {
  Strategy: "strategy",
  Categories: "categories",
  QuantMetrics: "quant_metrics",
  Trust: "trust",
} as const;
export type Expand10XinsiderComTradersApi =
  | (typeof Expand10XinsiderComTradersApi)[keyof typeof Expand10XinsiderComTradersApi]
  | (string & {});

export const expand10XinsiderComTradersApiSchema: EnumSchema<Expand10XinsiderComTradersApi> =
  s.enumOf<Expand10XinsiderComTradersApi>(Expand10XinsiderComTradersApi);
