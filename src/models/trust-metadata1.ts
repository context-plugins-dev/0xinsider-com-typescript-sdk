import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustCompletenessSchema, type TrustCompleteness } from "./trust-completeness.js";
import {
  trustFreshnessInternalSchema,
  trustFreshnessSchema,
  type TrustFreshness,
} from "./trust-freshness.js";
import { trustReconciliationSchema, type TrustReconciliation } from "./trust-reconciliation.js";
import { trustSourceSchema, type TrustSource } from "./trust-source.js";

/**
 * Since 2026-10-27 always not_computed: pnl.realized and pnl.exact are retired and never sent
 * (#29830). The key stays so the object keeps its shape.
 */
export type TrustMetadata1 = {
  /**
   * Source metadata for a trust-critical value. Providers and DB/read models own business truth;
   * clients should not infer missing provider facts from titles, slugs, zeros, or empty arrays.
   */
  source: TrustSource;
  /**
   * Freshness metadata for a trust-critical value. This is separate from transport cache fields in
   * ResponseMeta.
   */
  freshness: TrustFreshness;
  /** How provider-owned facts were reconciled with stored/read-model values. */
  reconciliation: TrustReconciliation;
  /** Whether the described value or result set is complete for its stated contract. */
  completeness: TrustCompleteness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trustMetadata1Properties: s.Shape<TrustMetadata1> = {
  source: trustSourceSchema,
  freshness: trustFreshnessInternalSchema,
  reconciliation: trustReconciliationSchema,
  completeness: trustCompletenessSchema,
};

export const trustMetadata1InternalSchema: Schema<TrustMetadata1> = s.object<TrustMetadata1>(
  trustMetadata1Properties,
  { additionalProperties: s.json() },
);

export const trustMetadata1Schema: Schema<TrustMetadata1> = s.lazySchema(() =>
  s.object<TrustMetadata1>(
    {
      ...trustMetadata1Properties,
      freshness: trustFreshnessSchema,
    },
    { additionalProperties: s.json() },
  ),
);
