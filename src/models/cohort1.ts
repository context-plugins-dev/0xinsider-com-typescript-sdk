import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Cohort1 = {
  WiderHolder: "wider_holder",
  InPlay: "in_play",
  EmergingPile: "emerging_pile",
} as const;
export type Cohort1 = (typeof Cohort1)[keyof typeof Cohort1] | (string & {});

export const cohort1Schema: EnumSchema<Cohort1> = s.enumOf<Cohort1>(Cohort1);
