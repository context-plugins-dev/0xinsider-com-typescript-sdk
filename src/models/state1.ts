import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const State1 = {
  Paused: "paused",
  Uninitialized: "uninitialized",
  Stale: "stale",
  Backfilling: "backfilling",
  Live: "live",
} as const;
export type State1 = (typeof State1)[keyof typeof State1] | (string & {});

export const state1Schema: EnumSchema<State1> = s.enumOf<State1>(State1);
