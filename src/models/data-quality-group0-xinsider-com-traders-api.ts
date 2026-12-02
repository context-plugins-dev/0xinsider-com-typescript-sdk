import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  status20XinsiderComTradersApiSchema,
  type Status20XinsiderComTradersApi,
} from "./status20-xinsider-com-traders-api.js";

/** One group of response fields that share a writer and therefore share a clock. */
export type DataQualityGroup0XinsiderComTradersApi = {
  /**
   * Stable snake_case group name. Names are additive across releases, so match on the ones you know
   * and ignore the rest.
   */
  group: string;
  /**
   * The table and column that write this group, named so the verdict can be audited (for example
   * trader_rankings.computed_at).
   */
  owner: string;
  /**
   * fresh: served, and as_of carries this group's real observation or computation clock. partial:
   * some of the group's fields are served and some are missing. unknown: served, and this read has
   * no clock for it, so no age may be inferred. untracked: 0xinsider does not track this group for
   * this subject, by design. unavailable: the group could not be served. New values may be added;
   * treat one you do not recognize as unknown. fresh means the group is tracked and clocked, not
   * that it is inside any particular tolerance: compare as_of against your own.
   */
  status: Status20XinsiderComTradersApi;
  /**
   * When this group's values were observed or computed. Omitted whenever the read cannot measure
   * it, and never filled with the serialization time, the cache time, or another group's clock.
   */
  asOf?: Date;
  /** Why the status is not fresh. Omitted when it is. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataQualityGroup0XinsiderComTradersApiSchema: Schema<DataQualityGroup0XinsiderComTradersApi> =
  s.object<DataQualityGroup0XinsiderComTradersApi>(
    {
      group: s.string(),
      owner: s.string(),
      status: status20XinsiderComTradersApiSchema,
      asOf: s.optional(s.dateTime()),
      reason: s.optional(s.string()),
      _keysMap: {
        asOf: "as_of",
      },
    },
    { additionalProperties: s.json() },
  );
