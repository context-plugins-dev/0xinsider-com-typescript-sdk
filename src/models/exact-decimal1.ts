import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exact derived price: `wallet_positions.cost_basis_usd / wallet_positions.shares`. */
export type ExactDecimal1 = {
  /**
   * Plain decimal text at full source precision, including a minus sign for negative values and
   * trailing zeros when the source scale carries them. Parse as an arbitrary-precision decimal.
   */
  value: string;
  /** Unit of the value, such as `USD`, `USD/share`, or `shares`. */
  unit: string;
  /** Number of digits after the decimal point in `value`'s source atom. */
  scale: number;
  /** Backend-owned source or derivation basis. Treat it as provenance, not as a display label. */
  basis: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const exactDecimal1Properties: s.Shape<ExactDecimal1> = {
  value: s.string(),
  unit: s.string(),
  scale: s.int(),
  basis: s.string(),
};

export const exactDecimal1InternalSchema: Schema<ExactDecimal1> = s.object<ExactDecimal1>(
  exactDecimal1Properties,
  { additionalProperties: s.json() },
);

export const exactDecimal1Schema: Schema<ExactDecimal1> = s.lazySchema(() =>
  s.object<ExactDecimal1>(
    {
      ...exactDecimal1Properties,
      value: s.string().check(s.pattern("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?$")),
      scale: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
