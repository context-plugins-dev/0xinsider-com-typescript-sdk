import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Best grade present on the piled side; null when none. */
export const TopGrade2 = {
  S: "S",
  A: "A",
  B: "B",
} as const;
export type TopGrade2 = (typeof TopGrade2)[keyof typeof TopGrade2] | (string & {});

export const topGrade2Schema: EnumSchema<TopGrade2> = s.enumOf<TopGrade2>(TopGrade2);
