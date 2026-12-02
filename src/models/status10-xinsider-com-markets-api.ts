import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status10XinsiderComMarketsApi = {
  Fresh: "fresh",
  Stale: "stale",
  Available: "available",
  NotLive: "not_live",
  Unavailable: "unavailable",
} as const;
export type Status10XinsiderComMarketsApi =
  | (typeof Status10XinsiderComMarketsApi)[keyof typeof Status10XinsiderComMarketsApi]
  | (string & {});

export const status10XinsiderComMarketsApiSchema: EnumSchema<Status10XinsiderComMarketsApi> =
  s.enumOf<Status10XinsiderComMarketsApi>(Status10XinsiderComMarketsApi);
