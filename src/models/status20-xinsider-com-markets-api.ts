import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status20XinsiderComMarketsApi = {
  Live: "live",
  Insufficient: "insufficient",
  Stale: "stale",
  Unknown: "unknown",
  Degraded: "degraded",
} as const;
export type Status20XinsiderComMarketsApi =
  | (typeof Status20XinsiderComMarketsApi)[keyof typeof Status20XinsiderComMarketsApi]
  | (string & {});

export const status20XinsiderComMarketsApiSchema: EnumSchema<Status20XinsiderComMarketsApi> =
  s.enumOf<Status20XinsiderComMarketsApi>(Status20XinsiderComMarketsApi);
