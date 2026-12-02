import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How the pick settled. Never pending: a pending pick is a sealed entry. */
export const Outcome3 = {
  Win: "win",
  Loss: "loss",
  Void: "void",
} as const;
export type Outcome3 = (typeof Outcome3)[keyof typeof Outcome3] | (string & {});

export const outcome3Schema: EnumSchema<Outcome3> = s.enumOf<Outcome3>(Outcome3);
