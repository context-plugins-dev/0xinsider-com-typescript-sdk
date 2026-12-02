import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status30XinsiderComTradersApi = {
  Live: "live",
  Insufficient: "insufficient",
  Stale: "stale",
  Unknown: "unknown",
  Degraded: "degraded",
} as const;
export type Status30XinsiderComTradersApi =
  | (typeof Status30XinsiderComTradersApi)[keyof typeof Status30XinsiderComTradersApi]
  | (string & {});

export const status30XinsiderComTradersApiSchema: EnumSchema<Status30XinsiderComTradersApi> =
  s.enumOf<Status30XinsiderComTradersApi>(Status30XinsiderComTradersApi);
