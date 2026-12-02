import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The same rule as the parent record: measured when decided cleared min_decided_for_win_rate,
 * not_enough_data when the counts are real but the sample is under the floor. A chip on a market in
 * this game shows this row's rate when it is measured and the Esports bucket's otherwise.
 */
export const Status5 = {
  Measured: "measured",
  NotEnoughData: "not_enough_data",
} as const;
export type Status5 = (typeof Status5)[keyof typeof Status5] | (string & {});

export const status5Schema: EnumSchema<Status5> = s.enumOf<Status5>(Status5);
