import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How the pick settled, or pending. */
export const Outcome20XinsiderComPickOfTheDayApi = {
  Pending: "pending",
  Win: "win",
  Loss: "loss",
  Void: "void",
} as const;
export type Outcome20XinsiderComPickOfTheDayApi =
  | (typeof Outcome20XinsiderComPickOfTheDayApi)[keyof typeof Outcome20XinsiderComPickOfTheDayApi]
  | (string & {});

export const outcome20XinsiderComPickOfTheDayApiSchema: EnumSchema<Outcome20XinsiderComPickOfTheDayApi> =
  s.enumOf<Outcome20XinsiderComPickOfTheDayApi>(Outcome20XinsiderComPickOfTheDayApi);
