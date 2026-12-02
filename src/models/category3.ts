import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Canonical sport bucket the departed card carried. */
export const Category3 = {
  Basketball: "Basketball",
  Football: "Football",
  Baseball: "Baseball",
  Hockey: "Hockey",
  Mma: "MMA",
  Boxing: "Boxing",
  Soccer: "Soccer",
  Cricket: "Cricket",
  Golf: "Golf",
  Tennis: "Tennis",
  Esports: "Esports",
  Racing: "Racing",
  TableTennis: "Table Tennis",
  Pickleball: "Pickleball",
} as const;
export type Category3 = (typeof Category3)[keyof typeof Category3] | (string & {});

export const category3Schema: EnumSchema<Category3> = s.enumOf<Category3>(Category3);
