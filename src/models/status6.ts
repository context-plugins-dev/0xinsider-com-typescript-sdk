import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status6 = {
  Fresh: "fresh",
  Refreshing: "refreshing",
  Stale: "stale",
  NotLive: "not_live",
  Unknown: "unknown",
  Unavailable: "unavailable",
} as const;
export type Status6 = (typeof Status6)[keyof typeof Status6] | (string & {});

export const status6Schema: EnumSchema<Status6> = s.enumOf<Status6>(Status6);
