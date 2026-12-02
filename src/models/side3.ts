import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The outcome this wallet nets to. A wallet holding both outcomes is listed once, on its net side;
 * see `other_outcome_shares`.
 */
export const Side3 = {
  Yes: "YES",
  No: "NO",
} as const;
export type Side3 = (typeof Side3)[keyof typeof Side3] | (string & {});

export const side3Schema: EnumSchema<Side3> = s.enumOf<Side3>(Side3);
