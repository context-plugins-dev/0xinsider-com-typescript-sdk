import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Admission1 = {
  MostHeld48H: "most_held_48h",
} as const;
export type Admission1 = (typeof Admission1)[keyof typeof Admission1] | (string & {});

export const admission1Schema: EnumSchema<Admission1> = s.enumOf<Admission1>(Admission1);
