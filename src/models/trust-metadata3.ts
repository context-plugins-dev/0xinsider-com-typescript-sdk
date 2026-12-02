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
 * Deprecated since 2026-10-27 and never sent: it was present only with pnl.correction, which is
 * retired (#29830).
 */
export type TrustMetadata3 = {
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

const trustMetadata3Properties: s.Shape<TrustMetadata3> = {
  source: trustSourceSchema,
  freshness: trustFreshnessInternalSchema,
  reconciliation: trustReconciliationSchema,
  completeness: trustCompletenessSchema,
};

export const trustMetadata3InternalSchema: Schema<TrustMetadata3> = s.object<TrustMetadata3>(
  trustMetadata3Properties,
  { additionalProperties: s.json() },
);

export const trustMetadata3Schema: Schema<TrustMetadata3> = s.lazySchema(() =>
  s.object<TrustMetadata3>(
    {
      ...trustMetadata3Properties,
      freshness: trustFreshnessSchema,
    },
    { additionalProperties: s.json() },
  ),
);
