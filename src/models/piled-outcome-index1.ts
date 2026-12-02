import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PiledOutcomeIndex1 = {
  _0: 0,
  _1: 1,
} as const;
export type PiledOutcomeIndex1 = (typeof PiledOutcomeIndex1)[keyof typeof PiledOutcomeIndex1] | (number & {});

export const piledOutcomeIndex1Schema: EnumSchema<PiledOutcomeIndex1> =
  s.enumOf<PiledOutcomeIndex1>(PiledOutcomeIndex1);
