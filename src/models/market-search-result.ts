import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { status3Schema, type Status3 } from "./status3.js";

export type MarketSearchResult = {
  id: string;
  conditionId: string;
  title: string;
  slug: string | null;
  category: string | null;
  /**
   * Provider platform. Always polymarket, or null when the row carries no stored value.
   *
   * @default "polymarket"
   */
  platform?: "polymarket";
  /**
   * closed once Polymarket has closed trading or the market has resolved; active otherwise. The
   * same rule labels a market on markets/search, markets/explore and
   * market/{condition_id}/snapshot.
   */
  status: Status3;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketSearchResultSchema: Schema<MarketSearchResult> = s.object<MarketSearchResult>(
  {
    id: s.string(),
    conditionId: s.string(),
    title: s.string(),
    slug: s.nullable(s.string()),
    category: s.nullable(s.string()),
    platform: s.defaulted(s.literal("polymarket"), "polymarket"),
    status: status3Schema,
    _keysMap: {
      conditionId: "condition_id",
    },
  },
  { additionalProperties: s.json() },
);
