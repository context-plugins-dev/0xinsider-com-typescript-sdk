import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * closed once Polymarket has closed trading or the market has resolved; active otherwise. The same
 * rule labels a market on markets/search, markets/explore and market/{condition_id}/snapshot.
 */
export const Status3 = {
  Active: "active",
  Closed: "closed",
} as const;
export type Status3 = (typeof Status3)[keyof typeof Status3] | (string & {});

export const status3Schema: EnumSchema<Status3> = s.enumOf<Status3>(Status3);
