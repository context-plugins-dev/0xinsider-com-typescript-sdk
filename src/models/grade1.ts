import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Grade only when status is graded; null otherwise. */
export const Grade1 = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type Grade1 = (typeof Grade1)[keyof typeof Grade1] | (string & {});

export const grade1Schema: EnumSchema<Grade1> = s.enumOf<Grade1>(Grade1);
