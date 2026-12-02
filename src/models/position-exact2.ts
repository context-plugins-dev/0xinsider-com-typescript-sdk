import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exactDecimalInternalSchema, exactDecimalSchema, type ExactDecimal } from "./exact-decimal.js";
import { exactDecimal1InternalSchema, exactDecimal1Schema, type ExactDecimal1 } from "./exact-decimal1.js";

/**
 * Additive lossless source atoms for the display-safe position fields. Parse every `value` with
 * decimal-safe arithmetic; never recover exact values from the numeric twins.
 */
export type PositionExact2 = {
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  shares: ExactDecimal;
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  costBasisUsd?: ExactDecimal;
  /** Exact derived price: `wallet_positions.cost_basis_usd / wallet_positions.shares`. */
  avgPrice?: ExactDecimal1;
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  currentValueUsd: ExactDecimal;
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  initialValueUsd?: ExactDecimal;
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  cashPnl?: ExactDecimal;
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  realizedPnl?: ExactDecimal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const positionExact2Properties: s.Shape<PositionExact2> = {
  shares: exactDecimalInternalSchema,
  costBasisUsd: s.optional(s.lazy(() => exactDecimalInternalSchema)),
  avgPrice: s.optional(s.lazy(() => exactDecimal1InternalSchema)),
  currentValueUsd: exactDecimalInternalSchema,
  initialValueUsd: s.optional(s.lazy(() => exactDecimalInternalSchema)),
  cashPnl: s.optional(s.lazy(() => exactDecimalInternalSchema)),
  realizedPnl: s.optional(s.lazy(() => exactDecimalInternalSchema)),
  _keysMap: {
    costBasisUsd: "cost_basis_usd",
    avgPrice: "avg_price",
    currentValueUsd: "current_value_usd",
    initialValueUsd: "initial_value_usd",
    cashPnl: "cash_pnl",
    realizedPnl: "realized_pnl",
  },
};

export const positionExact2InternalSchema: Schema<PositionExact2> = s.object<PositionExact2>(
  positionExact2Properties,
  { additionalProperties: s.json() },
);

export const positionExact2Schema: Schema<PositionExact2> = s.lazySchema(() =>
  s.object<PositionExact2>(
    {
      ...positionExact2Properties,
      shares: exactDecimalSchema,
      costBasisUsd: s.optional(s.lazy(() => exactDecimalSchema)),
      avgPrice: s.optional(s.lazy(() => exactDecimal1Schema)),
      currentValueUsd: exactDecimalSchema,
      initialValueUsd: s.optional(s.lazy(() => exactDecimalSchema)),
      cashPnl: s.optional(s.lazy(() => exactDecimalSchema)),
      realizedPnl: s.optional(s.lazy(() => exactDecimalSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
