import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  status10XinsiderComMarketsApiSchema,
  type Status10XinsiderComMarketsApi,
} from "./status10-xinsider-com-markets-api.js";

export type MarketSnapshotFreshness = {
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

export const marketSnapshotFreshnessSchema: Schema<MarketSnapshotFreshness> =
  s.object<MarketSnapshotFreshness>(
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
