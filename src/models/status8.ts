import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A settled market's roster is whatever the provider still lists as open; it empties as holders
 * redeem.
 */
export const Status8 = {
  Open: "open",
  Closed: "closed",
  Resolved: "resolved",
} as const;
export type Status8 = (typeof Status8)[keyof typeof Status8] | (string & {});

export const status8Schema: EnumSchema<Status8> = s.enumOf<Status8>(Status8);
