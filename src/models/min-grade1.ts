import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MinGrade1 = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type MinGrade1 = (typeof MinGrade1)[keyof typeof MinGrade1] | (string & {});

export const minGrade1Schema: EnumSchema<MinGrade1> = s.enumOf<MinGrade1>(MinGrade1);
