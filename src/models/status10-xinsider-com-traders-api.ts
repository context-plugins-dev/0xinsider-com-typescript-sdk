import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * fresh when every group is fresh, unavailable when every group is unavailable, and partial in
 * every other case.
 */
export const Status10XinsiderComTradersApi = {
  Fresh: "fresh",
  Partial: "partial",
  Unknown: "unknown",
  Untracked: "untracked",
  Unavailable: "unavailable",
} as const;
export type Status10XinsiderComTradersApi =
  | (typeof Status10XinsiderComTradersApi)[keyof typeof Status10XinsiderComTradersApi]
  | (string & {});

export const status10XinsiderComTradersApiSchema: EnumSchema<Status10XinsiderComTradersApi> =
  s.enumOf<Status10XinsiderComTradersApi>(Status10XinsiderComTradersApi);
