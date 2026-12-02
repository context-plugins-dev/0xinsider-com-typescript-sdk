import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustMetadataInternalSchema, trustMetadataSchema, type TrustMetadata } from "./trust-metadata.js";
import {
  trustMetadata1InternalSchema,
  trustMetadata1Schema,
  type TrustMetadata1,
} from "./trust-metadata1.js";
import {
  trustMetadata2InternalSchema,
  trustMetadata2Schema,
  type TrustMetadata2,
} from "./trust-metadata2.js";
import {
  trustMetadata3InternalSchema,
  trustMetadata3Schema,
  type TrustMetadata3,
} from "./trust-metadata3.js";
import {
  trustMetadata5InternalSchema,
  trustMetadata5Schema,
  type TrustMetadata5,
} from "./trust-metadata5.js";
import {
  trustMetadata6InternalSchema,
  trustMetadata6Schema,
  type TrustMetadata6,
} from "./trust-metadata6.js";
import {
  trustMetadata7InternalSchema,
  trustMetadata7Schema,
  type TrustMetadata7,
} from "./trust-metadata7.js";
import {
  trustMetadata8InternalSchema,
  trustMetadata8Schema,
  type TrustMetadata8,
} from "./trust-metadata8.js";
import {
  trustMetadata9InternalSchema,
  trustMetadata9Schema,
  type TrustMetadata9,
} from "./trust-metadata9.js";

/** Field-level trust metadata. Present only when expand=trust or expand[]=trust is requested. */
export type TraderTrust2 = {
  /**
   * Since 2026-10-27 always not_computed: pnl.total is retired and never sent (#29830). The key
   * stays so the object keeps its shape.
   */
  totalPnl: TrustMetadata9;
  /**
   * Since 2026-10-27 always not_computed: pnl.realized and pnl.exact are retired and never sent
   * (#29830). The key stays so the object keeps its shape.
   */
  realizedPnl: TrustMetadata1;
  /**
   * Since 2026-10-27 always not_computed: pnl.net_total is retired and never sent (#29830). The key
   * stays so the object keeps its shape.
   */
  netTotalPnl: TrustMetadata2;
  /**
   * Deprecated since 2026-10-27 and never sent: it was present only with pnl.correction, which is
   * retired (#29830).
   */
  pnlCorrection?: TrustMetadata3;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  unrealizedPnl: TrustMetadata;
  /**
   * Computed, owned by trader_product_scope_records (markets) and dated by the record's
   * computed_at, since 2026-10-27 (#29830). For a wallet that traded no sports or esports market,
   * which never gets a record, owned by traders (last_synced), the completed sync that found none,
   * and dated by it, since 2026-10-29 (#30589, #30657; owned by traders (markets_traded) until
   * #30657).
   */
  marketsTraded: TrustMetadata5;
  /**
   * Computed, owned by trader_product_scope_records (win_rate) and dated by the record's
   * computed_at, since 2026-10-27 (#29830).
   */
  winRate: TrustMetadata6;
  /**
   * Since 2026-10-27 always not_computed: stats.daily_win_rate is retired and never sent (#29830).
   * The key stays so the object keeps its shape.
   */
  dailyWinRate: TrustMetadata7;
  /**
   * Computed, owned by trader_trade_daily_rollups (in_scope_volume_total) and dated by
   * traders.last_synced, since 2026-10-27 (#29830).
   */
  totalVolume: TrustMetadata8;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  grade: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  score: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  forecastScore: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  forecastEvidence: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  rank: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  streakTier: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  strategy: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  categoryStrengths: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  quantMetrics: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  lastActive: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  syncedAt: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  syncStatus: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  categoryRecords: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  categorySkillModel: TrustMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderTrust2Properties: s.Shape<TraderTrust2> = {
  totalPnl: trustMetadata9InternalSchema,
  realizedPnl: trustMetadata1InternalSchema,
  netTotalPnl: trustMetadata2InternalSchema,
  pnlCorrection: s.optional(s.lazy(() => trustMetadata3InternalSchema)),
  unrealizedPnl: trustMetadataInternalSchema,
  marketsTraded: trustMetadata5InternalSchema,
  winRate: trustMetadata6InternalSchema,
  dailyWinRate: trustMetadata7InternalSchema,
  totalVolume: trustMetadata8InternalSchema,
  grade: trustMetadataInternalSchema,
  score: trustMetadataInternalSchema,
  forecastScore: trustMetadataInternalSchema,
  forecastEvidence: trustMetadataInternalSchema,
  rank: trustMetadataInternalSchema,
  streakTier: trustMetadataInternalSchema,
  strategy: trustMetadataInternalSchema,
  categoryStrengths: trustMetadataInternalSchema,
  quantMetrics: trustMetadataInternalSchema,
  lastActive: trustMetadataInternalSchema,
  syncedAt: trustMetadataInternalSchema,
  syncStatus: trustMetadataInternalSchema,
  categoryRecords: trustMetadataInternalSchema,
  categorySkillModel: trustMetadataInternalSchema,
  _keysMap: {
    totalPnl: "total_pnl",
    realizedPnl: "realized_pnl",
    netTotalPnl: "net_total_pnl",
    pnlCorrection: "pnl_correction",
    unrealizedPnl: "unrealized_pnl",
    marketsTraded: "markets_traded",
    winRate: "win_rate",
    dailyWinRate: "daily_win_rate",
    totalVolume: "total_volume",
    forecastScore: "forecast_score",
    forecastEvidence: "forecast_evidence",
    streakTier: "streak_tier",
    categoryStrengths: "category_strengths",
    quantMetrics: "quant_metrics",
    lastActive: "last_active",
    syncedAt: "synced_at",
    syncStatus: "sync_status",
    categoryRecords: "category_records",
    categorySkillModel: "category_skill_model",
  },
};

export const traderTrust2InternalSchema: Schema<TraderTrust2> = s.object<TraderTrust2>(
  traderTrust2Properties,
  { additionalProperties: s.json() },
);

export const traderTrust2Schema: Schema<TraderTrust2> = s.lazySchema(() =>
  s.object<TraderTrust2>(
    {
      ...traderTrust2Properties,
      totalPnl: trustMetadata9Schema,
      realizedPnl: trustMetadata1Schema,
      netTotalPnl: trustMetadata2Schema,
      pnlCorrection: s.optional(s.lazy(() => trustMetadata3Schema)),
      unrealizedPnl: trustMetadataSchema,
      marketsTraded: trustMetadata5Schema,
      winRate: trustMetadata6Schema,
      dailyWinRate: trustMetadata7Schema,
      totalVolume: trustMetadata8Schema,
      grade: trustMetadataSchema,
      score: trustMetadataSchema,
      forecastScore: trustMetadataSchema,
      forecastEvidence: trustMetadataSchema,
      rank: trustMetadataSchema,
      streakTier: trustMetadataSchema,
      strategy: trustMetadataSchema,
      categoryStrengths: trustMetadataSchema,
      quantMetrics: trustMetadataSchema,
      lastActive: trustMetadataSchema,
      syncedAt: trustMetadataSchema,
      syncStatus: trustMetadataSchema,
      categoryRecords: trustMetadataSchema,
      categorySkillModel: trustMetadataSchema,
    },
    { additionalProperties: s.json() },
  ),
);
