import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Reason1 = {
  TeamCardinality: "team_cardinality",
  OutcomeCardinality: "outcome_cardinality",
  PriceCardinality: "price_cardinality",
  NonFinitePrice: "non_finite_price",
  OutOfRangePrice: "out_of_range_price",
  NonComplementaryPrices: "non_complementary_prices",
  AmbiguousIdentity: "ambiguous_identity",
  FinalIdentityMismatch: "final_identity_mismatch",
} as const;
export type Reason1 = (typeof Reason1)[keyof typeof Reason1] | (string & {});

export const reason1Schema: EnumSchema<Reason1> = s.enumOf<Reason1>(Reason1);
