import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The player ranking tour. */
export const Tour1 = {
  Atp: "atp",
  Wta: "wta",
} as const;
export type Tour1 = (typeof Tour1)[keyof typeof Tour1] | (string & {});

export const tour1Schema: EnumSchema<Tour1> = s.enumOf<Tour1>(Tour1);
