import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Outcome2 = {
  Yes: "yes",
  No: "no",
  All: "all",
} as const;
export type Outcome2 = (typeof Outcome2)[keyof typeof Outcome2] | (string & {});

export const outcome2Schema: EnumSchema<Outcome2> = s.enumOf<Outcome2>(Outcome2);
