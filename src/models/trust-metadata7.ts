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
 * Since 2026-10-27 always not_computed: stats.daily_win_rate is retired and never sent (#29830).
 * The key stays so the object keeps its shape.
 */
export type TrustMetadata7 = {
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

const trustMetadata7Properties: s.Shape<TrustMetadata7> = {
  source: trustSourceSchema,
  freshness: trustFreshnessInternalSchema,
  reconciliation: trustReconciliationSchema,
  completeness: trustCompletenessSchema,
};

export const trustMetadata7InternalSchema: Schema<TrustMetadata7> = s.object<TrustMetadata7>(
  trustMetadata7Properties,
  { additionalProperties: s.json() },
);

export const trustMetadata7Schema: Schema<TrustMetadata7> = s.lazySchema(() =>
  s.object<TrustMetadata7>(
    {
      ...trustMetadata7Properties,
      freshness: trustFreshnessSchema,
    },
    { additionalProperties: s.json() },
  ),
);
