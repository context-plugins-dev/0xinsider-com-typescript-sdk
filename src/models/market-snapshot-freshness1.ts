import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  status10XinsiderComMarketsApiSchema,
  type Status10XinsiderComMarketsApi,
} from "./status10-xinsider-com-markets-api.js";

/**
 * Freshness requires the dedicated two-second post-publication marker to match the retained vintage
 * and non-invalidated data timestamp; timestamp presence alone is insufficient. as_of records
 * compute start, so stale_after_s is omitted rather than implying as_of plus two seconds. Missing
 * membership is not_live only in a fresh source; stale membership remains stale and unreadable
 * source data is unavailable. Repeated lookups reuse the shared payload and typed index for an
 * unchanged generation.
 */
export type MarketSnapshotFreshness1 = {
  status: Status10XinsiderComMarketsApi;
  source: string;
  asOf?: Date;
  /**
   * Age-relative freshness bound when known. Omitted for live_sports: its as_of records compute
   * start, while its two-second freshness marker starts at publication.
   */
  staleAfterS?: number;
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketSnapshotFreshness1Schema: Schema<MarketSnapshotFreshness1> =
  s.object<MarketSnapshotFreshness1>(
    {
      status: status10XinsiderComMarketsApiSchema,
      source: s.string(),
      asOf: s.optional(s.dateTime()),
      staleAfterS: s.optional(s.int()),
      reason: s.optional(s.string()),
      _keysMap: {
        asOf: "as_of",
        staleAfterS: "stale_after_s",
      },
    },
    { additionalProperties: s.json() },
  );
