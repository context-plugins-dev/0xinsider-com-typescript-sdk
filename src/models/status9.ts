import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * graded has a proven grade; ungraded is a proven null grade; unknown has no valid historical
 * observation.
 */
export const Status9 = {
  Graded: "graded",
  Ungraded: "ungraded",
  Unknown: "unknown",
} as const;
export type Status9 = (typeof Status9)[keyof typeof Status9] | (string & {});

export const status9Schema: EnumSchema<Status9> = s.enumOf<Status9>(Status9);
