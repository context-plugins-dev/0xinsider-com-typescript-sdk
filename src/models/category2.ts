import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Canonical sport bucket (e.g. Basketball, Tennis); null when the raw category has no canonical
 * mapping.
 */
export const Category2 = {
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
export type Category2 = (typeof Category2)[keyof typeof Category2] | (string & {});

export const category2Schema: EnumSchema<Category2> = s.enumOf<Category2>(Category2);
