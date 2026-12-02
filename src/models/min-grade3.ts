import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MinGrade3 = {
  S: "S",
  A: "A",
  B: "B",
} as const;
export type MinGrade3 = (typeof MinGrade3)[keyof typeof MinGrade3] | (string & {});

export const minGrade3Schema: EnumSchema<MinGrade3> = s.enumOf<MinGrade3>(MinGrade3);
