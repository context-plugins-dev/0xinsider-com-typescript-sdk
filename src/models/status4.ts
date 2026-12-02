import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * measured: decided cleared min_decided_for_win_rate and win_rate carries the rate.
 * not_enough_data: the counts are real but the sample is under the floor, so no percent is
 * published. A failed read is an error response, never a status value.
 */
export const Status4 = {
  Measured: "measured",
  NotEnoughData: "not_enough_data",
} as const;
export type Status4 = (typeof Status4)[keyof typeof Status4] | (string & {});

export const status4Schema: EnumSchema<Status4> = s.enumOf<Status4>(Status4);
